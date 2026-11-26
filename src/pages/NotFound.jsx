import { Link } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export default function NotFound({ message = 'This page has been archived.' }) {
  useTitle('Not found')
  return (
    <div className="flex min-h-[80dvh] flex-col items-center justify-center px-5 pt-28 text-center">
      <p className="label mb-6 text-stone">404</p>
      <h1 className="display max-w-3xl text-5xl md:text-7xl">{message}</h1>
      <Link to="/shop" className="label link-line mt-10">
        Return to shop →
      </Link>
    </div>
  )
}
