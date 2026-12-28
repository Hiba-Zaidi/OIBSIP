# Temperature Converter

An interactive web tool built with **HTML5**, **CSS3**, and **Vanilla JavaScript** that converts temperature values between **Celsius (°C)**, **Fahrenheit (°F)**, and **Kelvin (K)** with real-time input validation and edge-case handling.

## Features

- **Real-time & submit validation:** Rejects empty inputs, non-numeric text, and mixed unit strings (such as `25C`).
- **Input unit selector:** Radio buttons to select Celsius (`°C`), Fahrenheit (`°F`), or Kelvin (`K`).
- **Simultaneous output display:** Shows converted values for all three temperature scales at once.
- **Convert & Clear controls:** Form submission on **Convert** and a **Clear** button to reset inputs, errors, and outputs.
- **Absolute zero protection:** Displays an error message for values below absolute zero (`-273.15 °C` / `0 K` / `-459.67 °F`) with floating-point tolerance.
- **Centered, responsive UI:** Card layout with tabular numeric formatting and mobile stacking.

## Tech Stack

- **HTML5** (`index.html`)
- **CSS3** (`style.css`)
- **JavaScript (Vanilla)** (`script.js`)

## Project Structure

```text
temperature-converter/
├── index.html
├── style.css
├── script.js
└── README.md