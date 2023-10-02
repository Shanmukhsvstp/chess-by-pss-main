// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, updateProfile } from "firebase/auth";
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";
import 'firebase/storage';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {  
  apiKey: "AIzaSyCvHY4mha0VDv2KOdhjOy0Ce6XawdvZ61k",
  authDomain: "chess-by-pss.firebaseapp.com",
  databaseURL: "https://chess-by-pss-default-rtdb.firebaseio.com",
  projectId: "chess-by-pss",
  storageBucket: "chess-by-pss.appspot.com",
  messagingSenderId: "74266662946",
  appId: "1:74266662946:web:4a33c5a183fe89d113d27b",
  measurementId: "G-H5SB4LTW7Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const storage = getStorage(app);

export const auth = getAuth(app);
export const user = auth.currentUser;

// export default function server(){
//   <>Nothing is Here!</>
// }



// STorage

export async function uploadDP(file, currentUser, setLoading){
  const fileRef = ref(storage, "users/" + currentUser.uid +'/'+ file)

  // const snapshot = await uploadBytes(fileRef, file);
  setLoading(true);

  uploadBytes(fileRef, file).then((snapshot) => {
    alert('Uploaded Image! Please Wait While We Update Your Profile.'); 
    getDownloadURL(fileRef).then(url => {
    console.log('Download URL', url)
    updateProfile(currentUser,{photoURL: url}).then(() => {
      // Profile updated!
      alert('Profile updated Successfully!');
      setLoading(false);
      // ...
    }).catch((error) => {
      // An error occurred
      setLoading(false);
      alert(error)
      // ...
    });

}).catch((error)  => {
      setLoading(false);
      alert(error)
});

    
  }).catch((error) => {
      setLoading(false);
      alert(error)
  });
  
  // const photoURL = await getDownloadURL(fileRef);

  // updateProfile(currentUser, {photoURL: photoURL});
  // console.log(dpUrl);

  // alert('Image Uploaded! Please wait while we update your profile')

} 