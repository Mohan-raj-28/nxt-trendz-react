import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import LoaderView from '../LoaderView'
import './index.css'

const BlogItemDetails = () => {
  const {id} = useParams()
  const [blogData, setBlogData] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getBlogItemData = async () => {
      const response = await fetch(`https://apis.ccbp.in/blogs/${id}`)
      const data = await response.json()
      const updatedData = {
        title: data.title,
        imageUrl: data.image_url,
        content: data.content,
        avatarUrl: data.avatar_url,
        author: data.author,
      }
      setBlogData(updatedData)
      setIsLoading(false)
    }
    getBlogItemData()
  }, [id])

  return (
    <div className="blog-container">
      {isLoading ? (
        <LoaderView />
      ) : (
        <div className="blog-info">
          <h1 className="blog-details-title">{blogData.title}</h1>
          <div className="author-details">
            <img className="author-pic" src={blogData.avatarUrl} alt={blogData.author} />
            <p className="details-author-name">{blogData.author}</p>
          </div>
          <img className="blog-image" src={blogData.imageUrl} alt={blogData.title} />
          <p className="blog-content">{blogData.content}</p>
        </div>
      )}
    </div>
  )
}

export default BlogItemDetails
