// import Logo from "./components/common/Logo";
// import AnnouncementBar from "./components/layout/AnnouncementBar";
// import AppRoutes from "./routes/AppRoutes";
// import SearchBar from "./components/layout/SearchBar";
// import { useState } from "react";
// /**
//  * NexCart Root Application
//  *
//  * Entry point for the application's route rendering.
//  *
//  * Global providers and browser-level configuration
//  * are initialized in main.jsx.
//  */
// /*
// function App() {
//   return (
//     // <AppRoutes />
//     <>
//       <AnnouncementBar />
//       <Logo showTagline={true} iconSize={28} className="mx-auto mt-4" />
//     </>
//   );
// }

// export default App;
// */

// // function App() {
// //   const [searchValue, setSearchValue] = useState("");

// //   const handleSearch = (query) => {
// //     console.log("Searching for:", query);
// //   };

// //   return (
// //     <main className="min-h-screen p-8">
// //       <AnnouncementBar />
// //       <div className="mx-auto max-w-xl flex-between gap-0 flex-col  ">
// //         <Logo showTagline={true} iconSize={28} className="mx-auto mt-4" />
// //         <SearchBar
// //           value={searchValue}
// //           onChange={setSearchValue}
// //           onSubmit={handleSearch}
// //         />
// //       </div>
// //     </main>
// //   );
// // }

// // export default App;
// // import NavbarActions from "./components/layout/NavbarActions";

// // function App() {
// //   return (
// //     <main className="min-h-screen p-8">
// //       {/* <AppRoutes /> */}
// //       <div className="flex justify-end">
// //         <NavbarActions cartCount={100} wishlistCount={100}  />
// //       </div>
// //     </main>
// //   );
// // }

// // export default App;
// // import Navbar from "./components/layout/Navbar";

// // function App() {
// //   return (
// //     <>
// //       <AnnouncementBar />

// //       <Navbar cartCount={3} wishlistCount={5} />

// //       <main className="min-h-[200vh] p-8 text-center">
// //         <h1>Scroll down to test NexCart Navbar</h1>
// //       </main>
// //     </>
// //   );
// // }

// // export default App;

// // import MobileMenu from "./components/layout/MobileMenu";

// // function App() {
// //   const [searchValue, setSearchValue] = useState("");

// //   const handleSearch = (query) => {
// //     console.log("Mobile search:", query);
// //   };

// //   return (
// //     <main className="min-h-screen p-4">
// //       <div className="flex justify-end">
// //         <MobileMenu
// //           searchValue={searchValue}
// //           onSearchChange={setSearchValue}
// //           onSearchSubmit={handleSearch}
// //           cartCount={12}
// //           wishlistCount={2}
// //         />
// //       </div>

// //       <div className="mt-[100vh]">Scroll testing content</div>
// //     </main>
// //   );
// // }

// // export default App;

// import Footer from "./components/layout/Footer";

// function App() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <main className="flex-1 p-8">
//         <h1>Footer Testing</h1>
//       </main>

//       <Footer
//         socialLinks={{
//           instagram: "https://instagram.com",
//           facebook: "https://facebook.com",
//           twitter: "https://twitter.com",
//           youtube: "https://youtube.com",
//         }}
//       />
//     </div>
//   );
// }

// export default App;

import AppRoutes from "./routes/AppRoutes";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <AppRoutes />

      <ToastContainer
        position="top-right"
        autoClose={3500}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        draggable
        theme="colored"
        limit={4}
      />
    </>
  );
}

export default App;
