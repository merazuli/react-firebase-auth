import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../firebase/firebase.init';



// login with google 
const googleProvider = new GoogleAuthProvider()



const AuthProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);

    const [user, setUser] = useState(null)
    // create user 
    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }
    // sign in with google 
    const signInWithGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, googleProvider)

    }

    // signin user /login user 

    const signInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }
    // sign out /logout 
    const signOutUser = () => {
        setLoading(true)
        return signOut(auth);
    }

    // get current user info 
    onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
            console.log("inside observer:if", currentUser);
        }
        else {
            console.log("inside observer:else", currentUser);
        }

    })

    // useEffect(()=>{},[])

    // useEffect(() => {
    //     // step -1:observer set 
    //     // step -2 :set in a variable 
    //     // step - 3: return and call the variable so that you can clear the ref



    // }, [])

    useEffect(() => {
        // set mount the observer 
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log('current user in auth state change', currentUser)
            setUser(currentUser)
            setLoading(false)
        })
        // cleart the observer on unmount 
        return () => {
            unsubscribe();
        }
    }, [])


    const authInfo = {
        user,
        loading,
        // createUser: createUser,
        createUser,
        // signInUser:signInUser,
        signInUser,
        // sign out :log out 
        signOutUser,
        // sign in with google 
        signInWithGoogle,
    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;