import { createContext, useState, } from "react";
import { toast } from "react-toastify";


// eslint-disable-next-line react-refresh/only-export-components
export const BookCountext =createContext()





const BookProvider = ({children}) => {
  
   const [storedBook, setStoredBook] = useState([]);
   const [wishList, setwishList] =useState([]);


   const handelRedButton = (currentBook) => {
     //step 1 :store book id || store book object
     //step 2 :store where to store
     // step 3 : array or Collection
     // step 4 :If the book is alreddy exist then show a alert or toast
     //step 5 :if ont then add the book in the array or collection
     console.log(currentBook);
     const isExidtBook = storedBook.find(
       (book) => book.bookId == currentBook.bookId,
     );

     if (isExidtBook) {
      toast.warning(`${currentBook.bookName}The book is already exist`);
       
       return;
     } else {
       setStoredBook([...storedBook, currentBook]);
     toast.success(`${currentBook.bookName} is add Red List `)
     }
     console.log(currentBook, storedBook);
   };




  //  whis list 
   const handelwishList = (currentBook) => {
     //step 1 :store book id || store book object
     //step 2 :store where to store
     // step 3 : array or Collection
     // step 4 :If the book is alreddy exist then show a alert or toast
     //step 5 :if ont then add the book in the array or collection
     console.log(currentBook);


const isExistInReadLisst=storedBook.find((book) => book.bookId ==currentBook.bookId)

if(isExistInReadLisst){
  toast.error("This book is already in Read list")
  return
}




     const isExidtBook = wishList.find(
       (book) => book.bookId == currentBook.bookId,
     );

     if (isExidtBook) {
       toast.warning(`${currentBook.bookName}The book is already exist`);

       return;
     } else {
       setwishList([...wishList, currentBook]);
       toast.success(`${currentBook.bookName} is added to wish list `);
     }
     console.log(currentBook, storedBook);
   };






 
    const data = {
     storedBook,
      setStoredBook,
      handelRedButton,
      // whis list golo pas korbo 
      wishList,
      setwishList,
      handelwishList,

    };


    return <BookCountext.Provider value={data}>
      {children}
    </BookCountext.Provider>
};

export default BookProvider;