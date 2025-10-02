
import Navbar from '@/components/navbar'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-6">Premium Headphones</h1>
        <Image
          src="/music.jfif"
          alt="Headphones"
          width={400}
          height={400}
          className="mx-auto mb-4 rounded"
        />
        <p className="mb-4">Experience the best sound quality with our premium headphones.you can buy all the branded headphones.</p>
        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Buy Now</button>
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Add to Cart</button>
        </div>
      </main>
    </>
  )
}
