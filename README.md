In this project, let's build **Personal Finance Tracker-2** by applying the
concepts we have learned till now.

### Refer to the image below:

<br/>
<div style="text-align: center;">
    <img src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1719303922/finacetracer2_tngumg.gif" alt="personal-finance-tracker" style="max-width:95%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12)">
</div>
<br/>

### Design Files

<details>
<summary>Click to view</summary>

- [Extra Small (Size < 576px) and Small (Size >= 576px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719303974/financetracersmall_rzteht.png)
- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719303974/financetracer2big-empty_pyf1jw.png)
- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719303975/financetracerbig_sgsx8o.png)

</details>

### Set Up Instructions

<details>
<summary>Click to view</summary>

- Download dependencies by running `npm install`
- Start up the app using `npm run dev`
</details>

### Completion Instructions

<details>
<summary>Functionality to be added</summary>
<br/>

The app must have the following functionalities

- Initially, the list of TransactionList should be empty and the Description
  input and Amount input should be empty
- When non-empty values are provided for description and Amount and the **Add
  Transaction** button is clicked,
  - A new Transaction should be added to the list of TransactionList
  - The value inside the input elements for Amount and description should be
    updated to their initial values
- Whenever the user clicks on the Add Transaction button:
  - A list of items with the description and amount along with a Remove button
    should be displayed.
- When the Remove button is clicked, the item should be removed from the list.
- Three buttons should be present: `All`, `Above 10,000`, and `Below 10,000`.
  - When the **All** button is clicked, all the transactions should be rendered.
  - When the **Above 10,000** button is clicked, only transactions above 10,000
    should be shown.
  - When the **Below 10,000** button is clicked, only transactions below 10,000
    should be shown.

</details>

<details>
<summary>Implementation Files</summary>
<br/>

Use these files to complete the implementation:

- `src/components/FinanceTracker/index.jsx`
- `src/components/FinanceTracker/index.css`
- `src/main.jsx`
- `src/actions/financeActions.js`
- `src/reducers/financeReducer.js`
- `src/reducers/filterReducer.js`
- `src/App.jsx`
</details>

### Quick Tips

<details>
<summary>Click to view</summary>
<br>

- You can use the below cursor CSS property for buttons to set the type of mouse
  cursor, to show when the mouse pointer is over an element,

  ```
    cursor: pointer;
  ```

  <br/>
   <img src="https://assets.ccbp.in/frontend/content/react-js/cursor-pointer-img.png" alt="cursor pointer" style="width:100px" />

- Ensure the alt attribute has a Finance Background, and placeholders,text are
  the same as in the video to pass the test cases

</details>

### Resources

<details>
<summary>Image URLs</summary>

- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718276541/finance_hxg4lq.jpg](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718276541/finance_hxg4lq.jpg)
  alt should be **Finance Background**

</details>

<details>
<summary>Colors</summary>

<br/>

<div style="background-color: #ffffff ; width: 150px; padding: 10px; color: black">Hex: #ffffff</div>
<div style="background-color: #0d47a1 ; width: 150px; padding: 10px; color: white">Hex: #0d47a1</div>
<div style="background-color:#e3f2fd ; width: 150px; padding: 10px; color: black">Hex:#e3f2fd</div>

</details>

<details>
<summary>Font-families</summary>

- Roboto

</details>

> ### _Things to Keep in Mind_
>
> - All components you implement should go in the `src/components` directory.
> - Don't change the component folder names as those are the files being
>   imported into the tests.
> - **Do not remove the pre-filled code**
> - Want to quickly review some of the concepts you’ve been learning? Take a
>   look at the Cheat Sheets.
