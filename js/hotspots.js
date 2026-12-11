"use strict";

(() => {
    const Tour = window.Tour;
    const layer = document.getElementById("hotspots");
    let markers = [];

    // Koordinat yang sama dipakai untuk tekstur, orientasi awal, dan hotspot.
    Tour.direction = function direction(u, v) {
        const phi = u * 2 * Math.PI;
        const theta = v * Math.PI;
        return new AFRAME.THREE.Vector3(
            Math.cos(phi) * Math.sin(theta),
            Math.cos(theta),
            Math.sin(phi) * Math.sin(theta)
        );
    };

    Tour.setHotspots = function setHotspots(scene, navigate, showInfo) {
        layer.replaceChildren();
        const options = scene.routes.map(route => ({
            ...route,
            title: Tour.byId[route.to].title + (route.virtual ? " · Pintasan" : ""),
            action: () => navigate(route.to)
        }));
        const information = [
            {topic: scene.topic, u: scene.infoU, v: scene.infoV},
            ...(scene.extraInfo || [])
        ];
        for (const {topic, u, v} of information) {
            options.push({u, v, title: Tour.topics[topic].title, action: () => showInfo(topic)});
        }

        markers = options.map(option => {
            const marker = document.createElement("div");
            marker.className = "marker";
            marker.hidden = true;

            const button = document.createElement("button");
            button.className = option.dir ? "hs hs-arrow" : "hs hs-info";
            button.setAttribute("aria-label", option.title);
            if (option.dir) {
                button.dataset.dir = option.dir;
                button.innerHTML = '<svg aria-hidden="true"><use href="#chev"/></svg>';
            } else {
                button.textContent = "i";
            }
            const tip = document.createElement("span");
            tip.className = "tip";
            tip.setAttribute("aria-hidden", "true");
            tip.textContent = option.title;
            button.append(tip);
            button.addEventListener("click", option.action);
            marker.append(button);
            layer.append(marker);

            return {marker, u: option.u, v: option.v};
        });
    };

    Tour.projectHotspots = function projectHotspots(camera) {
        if (!camera || !markers.length || !layer.clientWidth) return;

        camera.updateMatrixWorld();
        const width = layer.clientWidth;
        const height = layer.clientHeight;
        const projected = new AFRAME.THREE.Vector3();

        for (const item of markers) {
            const {marker, u, v} = item;
            item.point ??= Tour.direction(u, v).multiplyScalar(80);
            const point = item.point;
            projected.copy(point).applyMatrix4(camera.matrixWorldInverse);
            const visible = projected.z < 0;
            projected.applyMatrix4(camera.projectionMatrix);
            const x = (projected.x + 1) * width / 2;
            const y = (1 - projected.y) * height / 2;
            marker.hidden = !visible || x < 26 || x > width - 26 || y < 26 || y > height - 26;
            if (!marker.hidden) {
                marker.style.left = x + "px";
                marker.style.top = y + "px";
                marker.firstElementChild.style.setProperty("--tip-shift",
                    Math.max(100, Math.min(width - 100, x)) - x + "px");
            }
        }
    };
    Tour.projectFlatHotspots = function projectFlatHotspots(centerU, centerV, imageWidth, imageHeight) {
        const width = layer.clientWidth;
        const height = layer.clientHeight;
        for (const {marker, u, v} of markers) {
            const deltaU = ((u - centerU + 1.5) % 1) - .5;
            const x = width / 2 + deltaU * imageWidth;
            const y = height / 2 + (v - centerV) * imageHeight;
            marker.hidden = x < 26 || x > width - 26 || y < 26 || y > height - 26;
            if (!marker.hidden) {
                marker.style.left = x + "px";
                marker.style.top = y + "px";
                marker.firstElementChild.style.setProperty("--tip-shift",
                    Math.max(100, Math.min(width - 100, x)) - x + "px");
            }
        }
    };
})();

