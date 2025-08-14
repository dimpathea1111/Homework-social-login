import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../../firebase/firebase-config";
import {
  useLoginMutation,
  useRegisterMutation,
} from "../../features/auth/authSlide";
import { useNavigate } from "react-router";
import {
  storeAccessToken,
  getDecryptedAccessToken,
} from "../../pages/utils/tokenUtils.js";

export const useLoginWithGoogle = () => {
  const [error, setError] = useState();
  const [pending, setIsPending] = useState(false);
  const [user, setUser] = useState(null);

  const provider = new GoogleAuthProvider();
  const [signUpRequest] = useRegisterMutation();
  const [loginRequest] = useLoginMutation();
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) setUser(user);
    });
    return () => unsub();
  }, []);

  const loginWithGoogle = async () => {
    setIsPending(true);
    try {
      const res = await signInWithPopup(auth, provider);
      const googleUser = res.user;

      try {
        // Try signup
        await signUpRequest({
          username: googleUser?.displayName.substring(0, 4),
          phoneNumber: googleUser?.phoneNumber,
          address: {},
          email: googleUser?.email,
          password: `${googleUser?.displayName.substring(0, 4)}${
            import.meta.env.VITE_SECRET_KEY
          }`,
          confirmPassword: `${googleUser?.displayName.substring(0, 4)}${
            import.meta.env.VITE_SECRET_KEY
          }`,
          profile: googleUser?.photoURL,
        }).unwrap();
      } catch (signupErr) {
        // If signup fails, try login
        const loginResponse = await loginRequest({
          email: googleUser?.email,
          password: `${googleUser?.displayName.substring(0, 4)}${
            import.meta.env.VITE_SECRET_KEY
          }`,
        }).unwrap();

        storeAccessToken(loginResponse?.accessToken);
        console.log("Decrypted token: ", getDecryptedAccessToken());
      }

      navigate("/products");
    } catch (err) {
      setError(err);
    } finally {
      setIsPending(false);
    }
  };

  const googleLogout = async () => {
    try {
      await signOut(auth);
      console.log("Logout successfully!");
    } catch (err) {
      setError(err);
    }
  };

  return { googleLogout, loginWithGoogle, pending, error, user };
};
