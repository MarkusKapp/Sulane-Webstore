import {initializeApp} from 'firebase/app'
import {getAuth} from "firebase/auth";
import { getFirestore} from "firebase/firestore";
//import { getDatabase, ref, set, get } from "firebase/database";


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBZNqLLYJ2hK4fSg5jvk9_CNIgEaviP6y4",
    authDomain: "sulanefb.firebaseapp.com",
    //databaseURL: "https://sulanefb-default-rtdb.europe-west1.firebasedatabase.app", //this is for REALTIME db, NOT firestore collections db
    projectId: "sulanefb",
    storageBucket: "sulanefb.firebasestorage.app",
    messagingSenderId: "891314688829",
    appId: "1:891314688829:web:0626ff87f270fbe8bc6b54"
};


const app = initializeApp(firebaseConfig);

//Cloud Firestore stores data in Documents, which are stored in Collections. Cloud Firestore creates collections and documents implicitly the first time you add data to the document. You do not need to explicitly create collections or documents.
const database = getFirestore(app);
export { database };
/*
TODO: 
- hetkel kõigil access kõigi datale firestore DBS. peab restrictima ära, et ainult sisselogitud inimene saaks ainult iseenda datat muuta. Adminnid saavad kõigi datat muuta, arvatavasti tuleb lisada rollina vms. 
- 
*/


const auth = getAuth(app);
export { auth };

// these were for REALTIME db, not firestore cloud collections
//const databaseRealTime = getDatabase(app);
//const database = firebase.database()
//export {database}


/*
write json to db REALTIME db, not firestore. neid saab teha ka firebase veebilehelt 

const jsonData = { id: 1, name: "Example" };

set(ref(database, 'json/example'), jsonData)
  .then(() => console.log('Data saved successfully'))
  .catch((error) => console.error('Error saving data:', error));


  retreive json from db  REALTIME 

get(ref(database, 'json/example'))
  .then((snapshot) => {
    if (snapshot.exists()) {
      console.log('Retrieved data:', snapshot.val());
    } else {
      console.log('No data found');
    }
  })
  .catch((error) => console.error('Error retrieving data:', error));


*/