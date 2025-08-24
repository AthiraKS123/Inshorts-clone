import { Container } from '@mui/material'
import React from 'react'
import  "./NewsContent.css";
import NewsCard from '../NewsCard/NewsCard';

const NewsContent = ({newsArray,newsResults,loadmore,setLoadmore}) => {
  return (
    <Container maxWidth="md">
        <div className="content">
            <div className="downloadMessage">
                <span className='downloadText'>For the best experience use inshorts app</span>
                <img src="https://assets.inshorts.com/website_assets/images/appstore.png" alt="" height="80%"/>
                <img src="https://assets.inshorts.com/website_assets/images/playstore.png" alt="" height="80%" />
            </div>
            {
             newsArray.map((newsItem)=>{
              return(
                <NewsCard  newsItem={newsItem} key={newsItem.title}/>
              )
             })
            }
            {loadmore <= newsResults && (

           
            <>
            <hr />
            <button className='loadmore' onClick={()=>{setLoadmore(loadmore+20)}}>
              Load More
            </button>

            </> )}
            
            
        </div>
    </Container>
  )
}

export default NewsContent