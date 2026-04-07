import React, { useState } from 'react'
import { Card, Badge } from '../components/ui'

const ResourcesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const articles = [
    { id: 1, title: 'Understanding Your Menstrual Cycle', category: 'Cycle Health', excerpt: 'Learn the four phases of your cycle and how they affect your body...', date: '2026-03-10' },
    { id: 2, title: 'PCOS and Insulin Resistance', category: 'PCOS', excerpt: 'Discover the connection between PCOS and insulin resistance...', date: '2026-03-08' },
    { id: 3, title: 'Best Foods for Hormonal Balance', category: 'Nutrition', excerpt: 'Top nutrients and foods that support hormonal health...', date: '2026-03-05' },
    { id: 4, title: 'Managing Thyroid Health', category: 'Thyroid', excerpt: 'Complete guide to thyroid function and management...', date: '2026-03-01' },
    { id: 5, title: 'Sleep and Hormones', category: 'Wellness', excerpt: 'How sleep affects your hormonal balance...', date: '2026-02-27' },
    { id: 6, title: 'Exercise for Hormonal Health', category: 'Fitness', excerpt: 'Types of exercise that support different phases of your cycle...', date: '2026-02-24' },
  ]

  const categories = ['all', ...new Set(articles.map(a => a.category))]

  const filtered = selectedCategory === 'all' 
    ? articles 
    : articles.filter(a => a.category === selectedCategory)

  return (
    <div className='py-12'>
      <div className='container max-w-4xl'>
        <h1 className='font-heading text-4xl font-bold text-text-dark text-center mb-8'>Women's Health Resources</h1>

        <div className='mb-8 flex flex-wrap gap-2 justify-center'>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full transition-colors capitalize font-medium ${
                selectedCategory === cat
                  ? 'bg-rose text-white'
                  : 'bg-lavender text-text-dark hover:bg-lilac'
              }`}
            >
              {cat === 'all' ? 'All Articles' : cat}
            </button>
          ))}
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {filtered.map(article => (
            <Card key={article.id} className='cursor-pointer hover:shadow-lg transition-shadow'>
              <div className='flex justify-between items-start mb-3'>
                <Badge variant='info'>{article.category}</Badge>
                <span className='text-xs text-text-mid'>{new Date(article.date).toLocaleDateString()}</span>
              </div>
              <h3 className='font-heading font-bold text-text-dark mb-2 hover:text-rose'>{article.title}</h3>
              <p className='text-text-mid text-sm mb-4'>{article.excerpt}</p>
              <a href='#' className='text-rose font-medium text-sm hover:underline'>Read More →</a>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResourcesPage
