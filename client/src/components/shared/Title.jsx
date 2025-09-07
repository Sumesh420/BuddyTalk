import React from 'react'
import {Helmet}  from "react-helmet-async"
const Title = ({
    title="Chat App",
    description="A chat app called Budddytalk"
}) => {
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description}></meta>
    </Helmet>
  
}

export default Title
