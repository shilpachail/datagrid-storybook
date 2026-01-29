# DataGrid Assignment – React + TypeScript

# Project Description

This project implements a 'custom DataGrid component' using "React and TypeScript", designed to handle 'large datasets efficiently'.

The main goal of the assignment was to build a grid that can render '50,000 rows' smoothly while supporting common grid features such as sorting, column resizing, and clean UI styling.  
No external data grid libraries were used.



# What I Implemented

# 1. Large Dataset Handling (High Priority)
- Generated a dataset of '50,000 rows'
- Implemented 'manual virtualization' so only visible rows are rendered
- This ensures smooth scrolling and good performance

# 2. Grid Structure
- Columns:
  - ID
  - Name
  - Age
  - Status
- Header remains 'fixed' while scrolling the data
- Semantic roles (`grid`, `row`, `columnheader`, `gridcell`) are used


## Sorting Functionality
- Sorting is supported on:
  - ID
  - Name
  - Age
- Clicking on a column header toggles 'ascending / descending' order
- Sorting resets scroll position to avoid UX confusion

---

## Column Resizing
- Columns 'ID, Name, and Age' can be resized
- Resize handles are available only where appropriate
- The 'Status column does not have resizing', as it is the last column
- Visual resize guide lines extend through the full grid height

---

## Status UI
- Status is displayed using 'UI badges'
- Two states:
  - Active (green)
  - Inactive (red)
- This improves readability compared to plain text


## Styling
- Styling is done 'only using Tailwind CSS'
- No inline CSS for visual design
- Clean, neutral colors for a professional look
- Hover effects added for better usability



## Storybook Integration
- The DataGrid component is documented in 'Storybook'
- Allows viewing and testing the component in isolation
- Helps demonstrate component behavior clearly

---

## Technologies Used
- React
- TypeScript
- Tailwind CSS
- Storybook
- Vite



## How to Run the Project

### Install dependencies
```bash
npm install
