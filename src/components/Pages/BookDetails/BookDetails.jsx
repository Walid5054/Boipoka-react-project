import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../../Utilities/addToDB';

const BookDetails = () => {
  const id = useParams()
  const bookId = parseInt(id.id)
  const data = useLoaderData()
  const singleBook = data.find(book => book.bookId === bookId)

  if (!singleBook) {
    return <div>Book not found</div>
  }

  const {bookName, image} = singleBook 

  const handleMarkAsRead = (id) => {
    addToStoredDB(id)
  }

  return (
    <div className='text-center w-2/3 mx-auto'>
      
       <img src={image} alt={bookName} />
       <h4>{bookName}</h4>
       <button onClick={() => handleMarkAsRead(bookId)} className='btn btn-accent'>Mark as Read</button>
       <button className='btn btn-outline'>Add to Wishlist</button>
    </div>
  );
};

export default BookDetails;