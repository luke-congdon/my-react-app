import React, {useState} from 'react';

export function SearchBar() {
    const [term, setTerm] = useState('');
    const [location, setLocation] = useState('');
    const [sortBy, setSortBy] = useState('');

    const sortByOptions = {
        'Best Match': 'best_match',
        'Highest Rated': 'rating',
        'Most Reviewed': 'review_count'
    };

    const getSortByClass = (sortByValue) => {
        return sortBy === sortByValue ? 'active' : '';
    };

    const sortByChange = (sortByValue) => {
        setSortBy(sortByValue);
    };

    const handleTermChange = (e) => setTerm(e.target.value);
    const handleLocationChange =(e) => setLocation(e.target.value);

    const handleSearch = (e) => {
        e.preventDefault();
    
        const searchData = {
            term: term.trim() || undefined,
            location: location.trim(),
            sort_by: sortBy
        };

        console.log('sending to Yelp API',searchData);
        // later call API function here
    };

    const renderSortByOptions = () => {
        return Object.keys(sortByOptions).map((displayName) => {
            const apiValue = sortByOptions[displayName];

            return (
                <li key={apiValue} className={getSortByClass(apiValue)}>{displayName}</li>
            );
        });
    };

    return (
        <div className="SearchBar">
          <div className="SearchBar-sortBy">
            <ul>
              {renderSortByOptions()}
            </ul>
          </div>

          <div>
            <form onSubmit={handleSearch} className="SearchBar-fields">
              <input
                placeholder="Search Businesses"
                value={term}
                onChange={handleTermChange}
              />
              <input
                placeholder="Where? (e.g. Cedar City, UT)"
                value={location}
                onChange={handleLocationChange}
              />
            </form>
          </div>
    
          <div className="SearchBar-submit">
            <button onClick={handleSearch}>Let's Go</button>
          </div>
        </div>
    );
}