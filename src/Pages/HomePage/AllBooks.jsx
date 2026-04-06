import React, { use } from 'react';

import BookCard from '../../Components/Ui/BookCard';

const booksPromise =fetch("/booksData.json").then(res =>res.json())


const AllBooks = () => {
    const books=use(booksPromise)
    console.log(books)



    return (
      <div className="my-12 container mx-auto max-sm:mt-30">
        <h2 className="font-bold text-4xl text-center">Books</h2>
        <div className='grid sm:grid-cols-2 gap-6 md:grid-cols-3 mt-10 '>
          {books.map((book,i) => {
            return <BookCard key={i} book={book}></BookCard>;
          })}
        </div>
      </div>
    );
};

export default AllBooks;