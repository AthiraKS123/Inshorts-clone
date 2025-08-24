
import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import NavInshorts from './Components/NavInshorts';
import NewsContent from './Components/NewsContent/NewsContent'; 
import apiKey from './data/config';
import Footer from './Components/Footer/Footer';


function App() {
  const [category,setCategory]=useState("general");
  const [newsArray,setNewsArray]=useState([])
  const [newsResults,setNewsResults]=useState();
  const [loadmore,setLoadmore]=useState(20);

  const newsApi=async()=>{
    try{
        const news=await axios.get(`https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}&category&pageSize=${loadmore}`)
        console.log(news);
        setNewsArray(news.data.articles)
        setNewsResults(news.data.totalResults)
    }
    
    catch(error){
      console.log(error);
    }
  };
  console.log(newsArray);
  useEffect(()=>{
    newsApi()
  },[newsResults,category,loadmore])
  return (
    <div className="App">
      <NavInshorts setCategory={setCategory} />
      <NewsContent loadmore={loadmore} setLoadmore={setLoadmore} newsArray={newsArray} newsResults={newsResults} />
      <Footer />
    </div>
  );
}

export default App;
