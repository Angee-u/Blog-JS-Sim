import express from "express"
import slugify from "slugify"
import { marked } from "marked"
import { JSDOM } from "jsdom"
import createDOMPurify from "dompurify"
import methodOverride from "method-override"
import bodyParser from "body-parser"
import multer from "multer"
import { readFileSync, writeFileSync } from "fs"
import { join } from "path"

const { window } = new JSDOM('')
const DOMPurify = createDOMPurify(window)

const app = express()
const port = 3000
const upload = multer({ dest: "uploads/" })

app.set('view engine', 'ejs');
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))
app.use('/uploads', express.static('uploads'))

// Storaging blogs
const blogList = []


// Route Pages. home page, articles, post, about, search
app.get("/", (req, res) => {
  res.render("index.ejs", { blogList })
})

app.get("/articles/:id", (req, res) => {
  const id = req.params.id
  
  const blog = blogList.find(blog => blog.id === id)
  console.log(id)
  console.log(blog)
  
  if (blog) {
    res.render('article', {blog})
  } else {
    res.status(404).send('Artigo não encontrado')
  }
})

app.get("/articles", (req, res) => {
  res.render("articles.ejs", { blogList })
})

app.get("/about", (req, res) => {
  res.render("about.ejs")
})

// Rendering post form
app.get("/post", (req, res) => {
  res.render("post.ejs")
})

// Find a blog by search
app.get("/search", (req, res) => {
  const query = req.query.query.toLowerCase()

  const searchBlogs = blogList.filter(blog => {
    return blog.title.toLowerCase().includes(query) ||
    blog.description.toLowerCase().includes(query) ||
    blog.cleanContent.toLowerCase().includes(query)
  })

  res.render("search.ejs", { blogs: searchBlogs, query: req.query.query})
})

// Sending post form
app.post("/post", upload.single("image"), (req, res) => {

    const title = req.body.title

    const dateCreated = Date.now()
    const formattedDate = new Intl.DateTimeFormat('pt-BR').format(dateCreated);
    
    const description = req.body.description
    const id = slugify(title)
    
    const content = req.body.content
    const markedContent = marked(content)

    const cleanContent = DOMPurify.sanitize(markedContent)

    const imageURL = req.file ? `/uploads/${req.file.filename}` : undefined

  const newBlog = {
    title: title,
    description: description,
    formattedDate: formattedDate,
    cleanContent: cleanContent,
    id: id,
    imageURL: imageURL
  }

  console.log('image')

  blogList.push(newBlog)

  res.redirect("/")

})

// Rendering a particular blog, to change it (form).
app.get("/articles/:id/edit", (req, res) => {
  const id = req.params.id
  const blog = blogList.find(blog => blog.id === id)

  res.render('edit', { blog })
})

// Sending the changes of the particular blog.
app.post("/articles/:id/edit", upload.single("image"), (req, res) => {
  const blogId = req.params.id

  
  const title = req.body.title
  const description = req.body.description
  const content = req.body.content

  const markedContent = marked(content)
  const cleanContent = DOMPurify.sanitize(markedContent)

  const index = blogList.findIndex(blog => blog.id === blogId)

  console.log(blogId)
  console.log(index)

  if (index !== -1) {

    let imageURL = blogList[index].imageURL

    if(req.file) {
      imageURL = `/uploads/${req.file.filename}`
    }

    blogList[index].title = title
    blogList[index].description = description
    blogList[index].cleanContent = cleanContent
    blogList[index].imageURL = imageURL

    res.redirect("/articles/" + blogId)
  } else {
    res.status(404).send("Artigo não encontrado")
  }

})

// Deleting a particular blog
app.delete("/articles/:id", (req, res) => {
  const id = req.params.id;

  const index = blogList.findIndex(blog => blog.id === id)
  console.log(id)

  console.log(id)
  console.log(index)

  if (index !== -1) {
    blogList.splice(index, 1)

    res.redirect('/')
  } else {
    res.status(404).send('Artigo não encontrado')
  }

}) 

app.listen(port, () => {
  console.log(`Server running on port: ${port}`)
})