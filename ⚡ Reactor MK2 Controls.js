/* Reactor MK2 controls for Sandboxels.
 * Requires switches.js (and its noConduct.js dependency).
 * Select CORE ON/OFF or WATER ON/OFF, then click the matching switch pixel.
 * This uses Sandboxels' supported tool API, not a browser overlay.
 */
(function () {
  function makeControl(id, label, color, from, to, description) {
    elements[id] = {
      name: label,
      color: color,
      category: "tools",
      desc: description,
      canPlace: false,
      tool: function(pixel) {
        if (!pixel || !elements[to]) return;
        if (pixel.element === from || pixel.element === to) {
          changePixel(pixel, to);
        }
      }
    };
  }
  makeControl("mk2_core_on", "CORE ON", "#35d65d", "switch_off", "switch_on", "Click the switch in the neutron cloner circuit to enable it.");
  makeControl("mk2_core_off", "CORE OFF", "#e64545", "switch_on", "switch_off", "Click the switch in the neutron cloner circuit to disable it.");
  makeControl("mk2_water_on", "WATER ON", "#45b8ff", "switch_off", "switch_on", "Click the switch in the water cloner circuit to enable it.");
  makeControl("mk2_water_off", "WATER OFF", "#2875d9", "switch_on", "switch_off", "Click the switch in the water cloner circuit to disable it.");
  console.log("Reactor MK2 control tools loaded. Select a tool, then click its circuit switch.");
})();
