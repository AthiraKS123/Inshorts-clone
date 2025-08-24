import React from 'react';
import "./Footer.css"

const Footer = () => {
  return (
    <div className='footer'>
        <span className='name'>
            Inshorts clone made by -{" "}
            <a href="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.iconfinder.com%2Ficons%2F317750%2Flinkedin_icon&psig=AOvVaw0QLWa4X1O-JMXcn1ewyztI&ust=1707140782328000&source=images&cd=vfe&opi=89978449&ved=0CBMQjRxqFwoTCNid_ZzqkYQDFQAAAAAdAAAAABAE">Athira</a>
        </span>
        <hr style={{width:"90%"}}/>
        <div className="iconContainer">
            <a href="https://img.freepik.com/premium-vector/modern-badge-logo-instagram-icon_578229-124.jpg">
            <i className='fab fa-instagram-square fa-2x'></i>
            </a>
            <a href="https://img.freepik.com/premium-vector/modern-badge-logo-instagram-icon_578229-124.jpg">
            <i className='fab fa-linkedin fa-2x'></i>
            </a>
            <a href="https://cdn.iconscout.com/icon/free/png-256/free-netlify-3629537-3032320.png">
            <i className='fab fa-link fa-2x'></i>
            </a>
        </div>

    </div>
  )
}

export default Footer