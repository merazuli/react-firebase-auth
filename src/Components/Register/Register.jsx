// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../context/AuthContext/AuthContext';
// import { auth } from '../../firebase/firebase.init';

const Register = () => {
    const { createUser } = use(AuthContext)




    const handleRegister = (event) => {
        event.preventDefault()
        const email = event.target.email.value;
        const password = event.target.password.value;
        createUser(email, password)
            .then(result => console.log(result.user))
            .cath(error => {
                console.log(error)
            })
    }


    // const handleRegister = (e) => {
    //     e.preventDefault();
    //     const email = e.target.email.value;
    //     const name = e.target.name.value;
    //     const password = e.target.password.value;

    //     createUserWithEmailAndPassword(auth, email, password)
    //         .then(result => console.log(result.user))
    //         .catch((error) => {
    //             console.log(error)
    //         })

    //     console.log(email, name, password)
    // }

    return (
        <div className="card bg-base-100 w-full max-w-sm mx-auto mt-10 shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-3xl text-center font-bold">Please Register !</h1>
                <form onSubmit={handleRegister}>
                    <fieldset className="fieldset">
                        {/* name field  */}
                        <label className="label">Name</label>
                        <input type="text" className="input" name="name" placeholder="Your Name" />
                        {/* email field  */}
                        <label className="label">Email</label>
                        <input type="email" className="input" name="email" placeholder="Your Email" />
                        {/* password field  */}
                        <label className="label">Password</label>
                        <input type="password" className="input" name='password' placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Register</button>
                    </fieldset>
                </form>
                <p>Already Have an account Please <Link className='font-bold ml-5 text-red-500' to="/login">Login</Link></p>
            </div>
        </div>
    );
};

export default Register;