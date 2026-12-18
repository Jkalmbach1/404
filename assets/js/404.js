(function () {
    "use strict";

    function fadeOut(el, delayMs, durationMs) {
        if (!el) {
            return;
        }
        window.setTimeout(function () {
            el.style.opacity = "1";
            el.style.transition = "opacity " + durationMs + "ms ease";
            void el.offsetWidth;
            el.style.opacity = "0";
            window.setTimeout(function () {
                el.style.display = "none";
            }, durationMs);
        }, delayMs);
    }

    function bindLightSwitch() {
        var lightSwitch = document.getElementById("sw");
        if (!lightSwitch) {
            return;
        }
        var apply = function () {
            document.body.classList.toggle("light", lightSwitch.checked);
        };
        lightSwitch.addEventListener("change", apply);
        apply();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindLightSwitch);
    } else {
        bindLightSwitch();
    }

    window.addEventListener("load", function () {
        fadeOut(document.querySelector(".loader"), 400, 400);
        fadeOut(document.querySelector(".animationload"), 400, 200);
    });
})();
