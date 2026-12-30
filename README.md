<<<<<<< HEAD
# Smart Automatic Door Simulator

A browser-based 3D sliding-door simulator built with HTML, CSS, JavaScript and Three.js. It uses three virtual sensor readings in a live 3×1 matrix.

## Run
1. Extract the ZIP and open the folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.
4. Keep an internet connection active for the Three.js CDN modules.

Alternative: run `python -m http.server 5500` in this folder and open `http://localhost:5500`.

## Controls
- Move the distance slider or use **Approach door / Move away**.
- Set the closing delay.
- Use manual open/close controls.
- Activate emergency mode to hold the door open.
- Drag the 3D scene to rotate; scroll to zoom.
- Reset to restore the starting values.

## Matrix method
The three sensor distances are stored as a 3×1 matrix:

`S = [[S1], [S2], [S3]]`

The application then:
1. Reads the three sensor distances in metres.
2. Compares each reading with the 2.00 m detection threshold.
3. Finds the smallest reading: `minimum = min(S1, S2, S3)`.
4. Detects a person when `minimum <= 2.00`.
5. Sends the detection result to the door controller.

The live matrix, comparisons, minimum value and final decision update when the person moves.

## Main files
- `index.html` — page structure
- `css/style.css` — dashboard styling
- `js/scene.js` — Three.js scene and camera
- `js/door.js` — sliding door animation
- `js/sensors.js` — virtual sensor readings
- `js/controller.js` — door state logic
- `js/linear-algebra.js` — matrix and live calculation
- `js/main.js` — interface and application startup

This is a teaching simulator. Sensor values are virtual and it is not a safety-certified door system.
=======
# smart-automatic-door-simulator
>>>>>>> 5d89eb3a7d11fb2c7505c3cc1add92434747514a
