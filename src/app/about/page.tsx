
import Navbar from '@/components/navbar'
import Image from 'next/image'

export default function About() {
  return (
    <>
      <Navbar />
      <main className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">About Our Headphones</h1>
        <Image
          src="/white.jfif"
          alt="About Headphones"
          width={300}
          height={300}
          className="mx-auto mb-4 rounded"
        />
        <p>We craft high-quality audio equipment designed for true audiophiles.
          there are all types of headphones.
        </p>
      </main>
    </>
  )
}
