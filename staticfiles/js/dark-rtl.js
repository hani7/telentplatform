"use strict";

document.addEventListener("DOMContentLoaded", function () {

  function applyThemeSettings(storageKey, attrName, switchEl, values) {
    const savedValue = localStorage.getItem(storageKey) || values.off;

    // Apply saved value
    document.documentElement.setAttribute(attrName, savedValue);

    // Set switch state correctly
    if (switchEl) {
      switchEl.checked = savedValue === values.on;

      switchEl.addEventListener("change", function (e) {
        const newValue = e.target.checked ? values.on : values.off;
        document.documentElement.setAttribute(attrName, newValue);
        localStorage.setItem(storageKey, newValue);
      });
    }
  }

  const darkSwitch = document.getElementById("darkSwitch");
  const rtlSwitch  = document.getElementById("rtlSwitch");

  // Dark mode
  applyThemeSettings(
    "theme",
    "data-theme",
    darkSwitch,
    { on: "dark", off: "light" }
  );

  // Respect active FOOTOP language direction if user selected a language
  const activeLang = localStorage.getItem("footop_lang");
  if (activeLang === "ar") {
    document.documentElement.setAttribute("dir", "rtl");
    if (rtlSwitch) rtlSwitch.checked = true;
  } else if (activeLang === "fr" || activeLang === "en") {
    document.documentElement.setAttribute("dir", "ltr");
    if (rtlSwitch) rtlSwitch.checked = false;
  } else {
    applyThemeSettings(
      "rtl",
      "dir",
      rtlSwitch,
      { on: "rtl", off: "ltr" }
    );
  }

});
