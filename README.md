# Video Call App

This is a simple video call application built with React. The app allows users to start or join video calls and includes a chat interface for communication during the call.

## Features

- Start or join a video call
- Real-time video streaming
- Chat functionality during the call

## Project Structure

```
video-call-app
├── public
│   ├── index.html         # Main HTML file
│   └── favicon.ico        # Favicon for the application
├── src
│   ├── components
│   │   ├── VideoCall.jsx  # Component for handling video calls
│   │   └── ChatBox.jsx    # Component for chat interface
│   ├── pages
│   │   ├── HomePage.jsx   # Landing page component
│   │   └── CallPage.jsx   # Component displayed during a call
│   ├── App.jsx            # Main application component
│   ├── index.js           # Entry point for the React application
│   └── styles
│       └── app.css        # CSS styles for the application
├── package.json           # npm configuration file
└── .gitignore             # Files and directories to ignore by Git
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd video-call-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the application, run:
```
npm start
```

This will launch the app in your default web browser. You can then start or join a video call from the home page.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.