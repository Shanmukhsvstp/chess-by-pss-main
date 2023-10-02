import React, { useEffect, useRef } from 'react'
import { getAuth, onAuthStateChanged, signInAnonymously, updateProfile } from "firebase/auth"; 
import { initializeApp } from 'firebase/app';
import { useRouter } from 'next/router';
import { auth } from './api/auth/Firebase';


export default function login() {

  const userName = useRef();
  const router = useRouter();

  // const firebaseConfig = {
  //   apiKey: "AIzaSyCvHY4mha0VDv2KOdhjOy0Ce6XawdvZ61k",
  //   authDomain: "chess-by-pss.firebaseapp.com",
  //   databaseURL: "https://chess-by-pss-default-rtdb.firebaseio.com",
  //   projectId: "chess-by-pss",
  //   storageBucket: "chess-by-pss.appspot.com",
  //   messagingSenderId: "74266662946",
  //   appId: "1:74266662946:web:4a33c5a183fe89d113d27b",
  //   measurementId: "G-H5SB4LTW7Z"
  // };
  // const init = initializeApp(firebaseConfig);
  // const auth = getAuth(init);



    const loginG = (e) => {
      e.preventDefault();
      signInAnonymously(auth)
  .then(() => {
    // Signed in..
    updateProfile(auth.currentUser, {displayName: userName.current.value}).then(()=>{

    }).catch((e)=>{
      alert(e);;
    })
    alert("Login Sucessfull!");
    console.log(auth.currentUser);
    router.push("/")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage);
    // ...
  });
      
    }

  useEffect(()=>{
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const uid = user.uid;
    router.push("/")

        // ...
      } else {
        // User is signed out
        // ...

      }
    });
  });


  return (
    <div>
        <center>
            <h1>Login</h1>
            <br /><br />
            <input style={{color: 'black'}} type="text" ref={userName} placeholder='Enter A Username' />
            <button onClick={loginG}>Login With Username As Guest</button>
        </center>
    </div>
  )
}
