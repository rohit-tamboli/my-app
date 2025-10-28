import React, { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Profile = () => {
  const [userDetails, setUserDetails] = useState(null);
  const fetchUserData = async () => {
    auth.onAuthStateChanged(async (user) => {
      console.log(user);

      const docRef = doc(db, "Users", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserDetails(docSnap.data());
        console.log(docSnap.data());
      } else {
        console.log("User is not logged in");
      }
    });
  };
  useEffect(() => {
    fetchUserData();
  }, []);

  async function handleLogout() {
    try {
      await auth.signOut();
      window.location.href = "/login";
      console.log("User logged out successfully!");
    } catch (error) {
      console.error("Error logging out:", error.message);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-2xl px-6 py-10 sm:px-12 sm:py-10 rounded-2xl transition-all duration-300">
      <div>
        <Link className="text-white" to="/login">
          Login
        </Link>
      </div>

      {userDetails ? (
        <>
          <h3>Welcome {userDetails.firstName} 🙏🙏</h3>
          <div>
            <p>Email: {userDetails.email}</p>
            <p>First Name: {userDetails.firstName}</p>
          </div>
          {/* <button className="btn btn-primary" onClick={handleLogout}>
            Logout
          </button> */}

          
            <Link className="text-white" to="/form">
             
              <button className="btn btn-primary">
                   Get Form
              </button>
            </Link>
          
        </>
      ) : (
        <p>
          Loading...{" "}
          <Link className="" to="/form">
            Form 
          </Link>
        </p>
      )}
    </div>
  );
};

export default Profile;
