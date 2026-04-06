import React, { useState } from 'react';

import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ReadList from '../../Components/Listed_List_Books/ReadList';
import WishList from '../../Components/Listed_List_Books/wishList';

const Books = () => {

  

  const [sortingType,setSortingType]=useState('');
  console.log(sortingType)
  return (
    <div className="container mx-auto my-5">
      <div className="flex justify-center">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn m-1">
            Sort By
          </div>
          <ul
            tabIndex="-1"
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li onClick={() => setSortingType("pages")}>
              <a>Pages</a>
            </li>
            <li onClick={() => setSortingType("asc")}>
              <a>Rating(asc)</a>
            </li>
            <li onClick={() => setSortingType("desc")}>
              <a>"Rating(desc)"</a>
            </li>
          </ul>
        </div>
      </div>
      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <ReadList sortingType={sortingType}></ReadList>
        </TabPanel>
        <TabPanel>
          <WishList sortingType={sortingType}></WishList>
        </TabPanel>
      </Tabs>
    </div>
  );
};;

export default Books;