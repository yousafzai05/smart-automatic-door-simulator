# Smart Automatic Door Simulator

A browser-based **3D Automatic Sliding Door Simulator** built with HTML, CSS, JavaScript, and Three.js. This project demonstrates the practical application of Linear Algebra through three virtual sensors, a live 3×1 matrix, and an automated door control system.

## Live Demo

**[View Smart Automatic Door Simulator](https://yousafzai05.github.io/smart-automatic-door-simulator/)**

## Features

- Interactive 3D sliding-door simulation.
- Three virtual distance sensors.
- Real-time 3×1 sensor matrix.
- Automatic door opening and closing.
- Live distance measurements and comparisons.
- Minimum sensor distance calculation.
- Adjustable door closing delay.
- Manual open and close controls.
- Emergency mode to keep the door open.
- 3D scene rotation and zoom.
- Reset functionality.

## Linear Algebra Implementation

The system represents three sensor readings using a 3×1 column matrix:

\[
S = \begin{bmatrix}
S_1 \\
S_2 \\
S_3
\end{bmatrix}
\]

**Detection Process:**

1. Read distance values from three virtual sensors.
2. Compare each distance with the 2.00 m detection threshold.
3. Find the minimum sensor distance:

   `minimum = min(S1, S2, S3)`

4. Detect a person if `minimum <= 2.00`.
5. Send the detection result to the door controller.

The matrix values, minimum distance, comparisons, and door decisions update dynamically as the person moves.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Three.js
- Linear Algebra

## Project Structure

```text
smart-automatic-door-simulator/
│
├── index.html
├── css/
│   └── style.css
│
└── js/
    ├── scene.js
    ├── door.js
    ├── sensors.js
    ├── controller.js
    ├── linear-algebra.js
    └── main.js
```

## How to Run Locally

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Keep an internet connection active for Three.js CDN modules.

## Important Note

This is an educational simulation developed to demonstrate Linear Algebra concepts in an automatic door control system. Sensor readings are virtual, and the project is not designed for real-world installation or safety-critical applications.

---

**Developed by:** Marjan Yousafzai & Husna Ali
