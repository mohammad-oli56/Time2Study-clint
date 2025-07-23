import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React, { useContext, useEffect, useState } from 'react';
import CheckoutForm from '../Form/CheckoutForm';
import { AuthContext } from '../contex/AuthContex';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

const Purchse = ({ session }) => {
    const { userprofile } = useContext(AuthContext);
    const { title, tutorName, fee, _id } = session;

    const [orderdata, setOrderdata] = useState({
        // coustomer: {
           
        // },
         name: '',
            email: '',
            image: '',
        sessionId: _id,
        price: fee,
        tutorName,
        title,
    });

    // Update user info in orderdata when userprofile changes
    useEffect(() => {
        if (userprofile) {
            setOrderdata((prev) => ({
                ...prev,
                // coustomer: {
                   
                // }
                 name: userprofile.displayName,
                    email: userprofile.email,
                    image: userprofile.photoURL,
            }));
        }
    }, [userprofile]);


    // console.log("🟨 Live Order Data:", orderdata);

    return (
        <dialog id="my_modal_3" className="modal">
            <div className="modal-box">
                <form method="dialog">
                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                </form>

                <h3 className="font-bold text-lg text-black">Confirm Booking</h3>
                <p className="py-2">Session: <strong>{title}</strong></p>
                <p className="py-1">Tutor: {tutorName}</p>
                <p className="py-1">Fee: {fee} ৳</p>
                <p className="py-1">Student Name: {userprofile?.displayName}</p>

                <div className="mt-4 text-center">
                    {/* <button
            className="btn btn-primary px-6"
            onClick={() => {
              console.log("✅ Final Order Data:", orderdata);
              alert("Booking Confirmed!");
              document.getElementById('my_modal_3').close();
            }}
          >
            Confirm & Pay
          </button> */}
                    <Elements stripe={stripePromise}>
                        <CheckoutForm fee={fee} userprofile={userprofile} orderdata={orderdata}/>
                    </Elements>
                </div>
            </div>
        </dialog>
    );
};

export default Purchse;
