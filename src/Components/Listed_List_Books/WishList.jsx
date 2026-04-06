import React, { useContext } from 'react';
import { BookCountext } from '../../Context-Api/BookContext';
import Wish_Digan from './Digan_Red_book/Wish_Digan';
import { HiOutlineInbox } from "react-icons/hi";
import { Link } from 'react-router';

const WishList = ({sortingType}) => {
      const {  wishList } = useContext(BookCountext);
        //   console.log( wishList,"booksContext");
            const wishListss = [...wishList].sort((a, b) => {
              if (sortingType === "asc") return a.rating - b.rating;
              if (sortingType === "desc") return b.rating - a.rating;
              return 0;
            });

    return (
      <div>
        {wishList.length == 0 ? (
          <div className="flex flex-col items-center justify-center min-h-100 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50 text-center p-10">
            <div className="bg-white p-6 rounded-full shadow-sm mb-4">
              <HiOutlineInbox className="text-6xl text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No Data Found
            </h2>
            <p className="text-gray-500 max-w-xs">
              Oops! It looks like there are no books in this list at the moment.
            </p>
            <Link to={'/'}
              
              className="mt-6 text-green-600 font-semibold hover:underline"
            >
              Go To Home
            </Link>
          </div>
        ) : (
          <>
            {" "}
            {wishListss.map((card, i) => (
              <Wish_Digan kay={i} card={card}></Wish_Digan>
            ))}
          </>
        )}
      </div>
    );
};

export default WishList;