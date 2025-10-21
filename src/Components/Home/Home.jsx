import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext/AuthContext';


const Home = () => {
    const authInfo = use(AuthContext)
    console.log("home auth info", authInfo)
    return (
        <div>
            <h1>This is Home</h1>
        </div>
    );
};

export default Home;