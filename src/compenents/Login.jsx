import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

import React from 'react';
import { auth } from '../Firebase/Firebase.int';
const googleProvider = new GoogleAuthProvider();
const Login = () => {
    const [user, setUser] = React.useState(null);
const handelGoogleSignIn = () => {
  // console.log('google sign in btn clicked');
  signInWithPopup(auth, googleProvider)
    .then(result => {
      console.log(result.user);
      setUser(result.user);
    })
    .catch(error => {
      console.log(error);
})
}
const handleGoogleSignOut = () => {
  signOut(auth)
    .then(() => {
      console.log('User signed out');
      setUser(null);
    })
    .catch(error => {
      console.log(error);
    });
};  
    return (
        <div>
            <h1>plz login </h1>
            {/* <button onClick={handelGoogleSignIn}>sign in with Google</button>
            <button onClick={handleGoogleSignOut}>sign out</button> */}


            {/* sign in status: toggle */}
            {
                user ? <button onClick={handleGoogleSignOut}>sign out</button> :
             <button onClick={handelGoogleSignIn}>sign in with Google</button>
            }
            <h1>{user?.displayName}</h1>
            <h2>{user?.email}</h2>
            <img src={user?.photoURL} alt="" />
        </div>
    );
};

export default Login;