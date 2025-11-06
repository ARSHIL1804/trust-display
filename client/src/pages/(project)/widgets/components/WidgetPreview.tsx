import Slider from '@/components/widgets/embed/Slider'
import React from 'react'


const testimonialDetail = {
  id: "689ee04bbbd2e5cc9bbcfcd8",
  authorName: "Arshil Vahora",
  authorProfilePic:
    "https://res.cloudinary.com/dqvamm7h4/image/upload/v1755432374/trustdisplay/gls2lpnceqyivoa7ogyc.png",
  authorTitle: "CEO",
  authorCompany: "OpenAI",
  content:
    "This is gooofor ejvifbvfnv.fbnfnmkn ignrvbufifbvunvubvbjfbvufnbkfbgfbbvfb fb jvnfrkbvfkb m mbj mbfbgfbn n.\n",
  rating: 4,
  createdAt: "2025-08-15T07:22:51.576Z",
};
export default function WidgetPreview() {
  return (
    <div>
        <Slider testimonials={[testimonialDetail, testimonialDetail]}/>
    </div>
  )
}
