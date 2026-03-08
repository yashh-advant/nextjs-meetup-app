import MeetupList from '@/components/meetups/MeetupList';
import { MongoClient } from 'mongodb';

// const DUMMY_MEETUPS = [
//   {
//     id: 'm1',
//     title: 'React Developers Meetup',
//     image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
//     address: 'Prahlad Nagar, Ahmedabad, Gujarat',
//   },
//   {
//     id: 'm2',
//     title: 'AI & Machine Learning Conference',
//     image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b',
//     address: 'SG Highway, Ahmedabad, Gujarat',
//   },
//   {
//     id: 'm3',
//     title: 'Startup Networking Event',
//     image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7',
//     address: 'IIM Ahmedabad Campus, Gujarat',
//   },
// ];

export default function HomePage(props) {
  return <MeetupList meetups={props.meetups} />;
}

export async function getStaticProps() {
  const client = await MongoClient.connect(process.env.MONGODB_URI);
  const db = client.db();

  const meetupCollections = db.collection('meetups');

  const meetups = await meetupCollections.find().toArray();
  // console.log(meetups);

  client.close();

  return {
    props: {
      meetups: meetups.map(meetup => ({
        id: meetup._id.toString(),
        title: meetup.title,
        image: meetup.image,
        address: meetup.address,
        description: meetup.description,
      })),
    },
  };
}
