import { Link } from "react-router";


const Book = ({ singlebook }) => {
  const { bookName, author, image, rating, category, tags, yearOfPublishing, publisher} = singlebook;
  return (
   <Link to={`/bookDetails/${singlebook.bookId}`}>
    <div>
      <div className="card bg-base-100 w-96 shadow-sm border">
        <figure className="p-4 bg-gray-100 w-2/3 mx-auto p-6">
          <img
            className="h-[166px]"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <div className="flex justify-center gap-10">
            {tags && tags.map(tag => (
              <button key={tag} className=" mr-2">{tag}</button>
            ))}
          </div>
          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <p>Book by: {publisher}</p>
          
          <div className="border-1 border-dashed"> </div>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">{category}</div>
            <div className="badge badge-outline">{rating}</div>
          </div>
        </div>
      </div>
    </div>
   '</Link>
  );
};

export default Book;