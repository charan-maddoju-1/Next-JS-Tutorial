import React from 'react'

const BlogLayout = ({children}) => {//actually children prop for layout page wraps all the pages present in the folder that contains layout.js file.  Prop name should be children only it should not be given any other name.
  return (
    <div>
      <h1>Blogs</h1>
      <div>{children}</div>
    </div>
  )
}

export default BlogLayout
