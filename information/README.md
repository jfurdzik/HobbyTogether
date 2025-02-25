# Alt+F4 React/JSX Style Guide


This style guide is mostly based on the Figma prototype created for our app. Below is some CSS styling definitions that can be used.


## Text

  - **Font**: Fira Code
  - **Size**: Make sure to use a scalable measuring metric, such as vw (viewport width), vh (viewport height), vmax (viewport maximum), or vmin (viewport minimum).

  ```css
.firaCodeFont {
    font-family: "Fira Code", serif;
    font-optical-sizing: auto;
    font-style: normal;
    font-size: 8vmin;
}
   ```

## Coloring

  - **Persistent Structures**: Please refer to the styling from the branch. This includes structure such as the Side Navigation Bar and Icons.
  - **Accents**: Please refer to styling done on the Figma for designs. However, accents can be in the color family/range of AccentColor shown below.
  - **Menus and Windows**: Shown below in PopUpColor class. Should appear to be transparent against a white background. 
  - **Success and Error**: [Subject to Change] Use conventional colors to indicate success and error messages along with text. Shown in classes SuccessColors and ErrorColors.

  ```css
.AccentColor {
    background-color: #4A4E69;
}

.PopUpColor {
    background-color: #dcdada;
}

.SuccessColor {
    background-color: #a7d8a0;
    background: rgba(51, 170, 51);
}
.ErrorColor {
    background-color: #d8bcbc;
}
```
