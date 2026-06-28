# User Management Dashboard

A responsive User Management Dashboard built with React, Vite, Tailwind CSS, and Axios, designed to interact with the JSONPlaceholder API.

## Features

- **Responsive UI:** Seamless navigation across mobile, tablet, and desktop screens.
- **User Table:** A clear table layout displaying core user attributes.
- **Search Functionality:** Instantly responsive matching logic across Name and Email.
- **Sorting:** Multi-field sorting by clicking on column headers.
- **Filter Popup:** Interactive dropdown to filter users by Department.
- **Pagination:** Flexible page-size controls (10, 25, 50, 100) and page navigation.
- **CRUD Operations:** Modal forms for Adding and Editing users.
- **Delete Confirmation:** Prevention of accidental deletions via safety prompt.
- **Validation:** Frontend checks to ensure fields are filled and emails are formatted correctly.

## Technologies Used

- **React 19**
- **Vite** for rapid bundling
- **Tailwind CSS** for modern utility-first styling
- **Styled Components** for specific custom layout elements
- **Lucide React** for crisp scalable icons
- **Axios** for API requests

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Assumptions and Data Mapping

Because `JSONPlaceholder` is a mock API, we made a few assumptions and transformations on the client-side:

1. **Names**: The API returns a full `name` string. We split this string by the first space to extract `firstName` and `lastName`.
2. **Departments**: The mock API does not have a department concept. We deterministically assign a placeholder department ("IT", "Engineering", "Sales", "Marketing", "HR") based on the user's ID for demonstration purposes.
3. **Immutability**: `POST`, `PUT`, and `DELETE` requests to JSONPlaceholder simulate a successful operation (HTTP 200/201) but do not persist data on their servers. To make the dashboard fully functional, we reflect these CRUD changes locally within the React state so the UI updates instantly.

## Architecture

The application is structured into the following directories:
- `src/api`: Houses the `axios` configuration and endpoints (`userService.js`).
- `src/components`: Contains modular React components (`Header`, `UserTable`, `UserForm`, etc.).
- `src/hooks`: Holds custom React hooks like `useUsers` for separating data fetching from UI presentation.
- `src/utils`: Contains shared constants and form validation scripts.

## Future Improvements

- Add robust State Management (Redux/Zustand) if the dashboard expands.
- Persistent backend database integration (e.g. Node.js + MongoDB or Supabase).
- Toast notifications for confirming successful CRUD actions rather than silent UI updates.
