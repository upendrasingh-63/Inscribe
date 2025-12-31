import BlogPage from "./components/BlogPage";
import { ThemeProvider } from "./components/ThemeContext";

function App() {
  return (
    <>
      <ThemeProvider>
        <BlogPage />
      </ThemeProvider>
    </>
  );
}

export default App;
