import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../../Utilities/addToDB';
import Book from '../Book/Book';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const ReadList = () => {

  const [readList, setReadList] = React.useState([])
  const [sort, setSort] = React.useState('')
  const data = useLoaderData();
  console.log(data)
  useEffect(() => {
    if (!data || !Array.isArray(data)) {
      return;
    }
    const storedBookData = getStoredBook();
    const convertedStoredBooks = storedBookData.map(id => parseInt(id))
    const storedBooks = data.filter(book => convertedStoredBooks.includes(book.bookId))
  
    setReadList(storedBooks)
  }, [data])
  const handleSort = (sortBy) => {
    setSort(sortBy)
    if(sortBy === 'pages'){
      const sortedBooks = [...readList].sort((a, b) => a.totalPages - b.totalPages);
      setReadList(sortedBooks)
    }
    if(sortBy === 'ratings'){
      const sortedBooks = [...readList].sort((a, b) => b.rating - a.rating);
      setReadList(sortedBooks)
    }
  }
  return (
    <div>
<details className="dropdown">
  <summary className="btn m-1">Sort By : {sort ? sort : ""}</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort('pages')}>Pages</a></li>
    <li><a onClick={()=>handleSort('ratings')}>Ratings</a></li>
  </ul>
</details>
        <Tabs>
    <TabList>
      <Tab>Read Book List</Tab>
      <Tab>My Wish List</Tab>
    </TabList>

    <TabPanel>
      <h2>{readList.length} books</h2>

      {
        readList.map(b =><Book key={b.bookId} singlebook={b}></Book>)
      }
    </TabPanel>
    <TabPanel>

    </TabPanel>
  </Tabs>
    </div>
  );
};

export default ReadList;