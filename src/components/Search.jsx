import React from 'react'

// const person = {
//     name: 'John',
//     age: 25,
//     location: 'New York'
// }
//
// const { name, age, location } = person;
// console.log(name, age, location);

const Search = ({searchTerm, setSearchTerm}) => {
    return (
        <div className="search">
            <div>
                <img src="./search.svg" alt="Search Icon"/>

                <input
                    type="text"
                    placeholder="Search throught thousands of movies"
                    value={ searchTerm }
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
    )
}
export default Search
