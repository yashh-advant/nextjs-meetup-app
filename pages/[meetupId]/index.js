import MeetupDetail from '@/components/meetups/MeetupDetail';
import { MongoClient, ObjectId } from 'mongodb';

function MeetupDetails(props) {
  return <MeetupDetail {...props.meetupdata} />;
}

export async function getStaticPaths() {
  const client = await MongoClient.connect(process.env.MONGODB_URI);
  const db = client.db();
  const meetupCollections = db.collection('meetups');

  const meetupIds = await meetupCollections.find({}, { projection: { _id: 1 } }).toArray();

  client.close();

  return {
    paths: meetupIds.map(meetup => ({
      params: {
        meetupId: meetup._id.toString(),
      },
    })),
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  const meetupId = params.meetupId;

  const client = await MongoClient.connect(process.env.MONGODB_URI);
  const db = client.db();
  const meetupCollections = db.collection('meetups');

  const meetup = await meetupCollections.findOne({ _id: new ObjectId(meetupId) });

  client.close();

  return {
    props: {
      meetupdata: {
        id: meetup._id.toString(),
        title: meetup.title,
        image: meetup.image,
        address: meetup.address,
        description: meetup.description,
      },
      fallback: 'blocking',
    },
  };
}

export default MeetupDetails;
