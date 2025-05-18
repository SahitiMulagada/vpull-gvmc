'use client'
import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { Calendar, MapPin, Clock, ArrowLeft, User, Phone, ThumbsUp, Reply, X, Facebook, Twitter, Instagram, Youtube, Play, Eye, Lightbulb, MessageCircle, Users, Home } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader'
import { useLanguage } from '@/contexts/LanguageContext';
import Link from 'next/link';
import Image from 'next/image';
import LightGallery from 'lightgallery/react';
import { Dialog } from '@headlessui/react';
import { cn } from '@/lib/utils';

// import styles
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';

// import plugins if you need
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';

import { FacebookEmbed, InstagramEmbed, YouTubeEmbed, XEmbed, PlaceholderEmbed } from 'react-social-media-embed';


// Move interfaces before the component
interface Comment {
  id: string;
  text: string;
  author: string;
  phone: string;
  date: string;
  likes: number;
  replies: Reply[];
}

interface Reply {
  id: string;
  text: string;
  author: string;
  date: string;
  likes: number;
}

interface SocialFeed {
  id: string;
  type: 'image' | 'video';
  thumbnail: string;
  url: string;
  title?: string;
}

// Add this constant at the top of the file
const DEFAULT_IMAGE = '/images/placeholder.jpg'; // Create this placeholder image in your public folder

// Events data can stay outside
const events = [
  {
    id: 1,
    title: "V-PULL Empowers Community-Led Climate Resilience in Visakhapatnam through JanMela and Social Cartography",
    date: "14 Feb, 2025",
    time: "10:00 AM",
    location: "Gnanapuram, ward 41, zone 5",
    description: `"V-PULL Empowers Community-Led Climate Resilience in Visakhapatnam through JanMela and Social Cartography.`,
    fullDescription: `Initiative:

Vizag-Prajamukhi Urban Living Lab (V-PULL) is working to advance climate resilience in Visakhapatnam.

Leadership & Coordination:

Led by Greater Visakhapatnam Municipal Corporation (GVMC) through its SRU Cell.

Events organized by The Energy and Resources Institute (TERI) and the T-CAP consortium.

Stakeholder Collaboration:

Includes institutions like GITAM University, Andhra University, Resident Welfare Associations (RWAs), NGOs, community representatives, and businesses.

Aims to collaboratively address urban climate challenges.

Community Engagement:

Conducted a social cartography exercise in Gnanapuram Gedda Veedhi.

Residents identified frequent flooding hotspots and water inundation challenges.

JanMela Event (February 14):

Featured Infographic Wall Arts to raise awareness about flood risks and preparedness.

Promoted practical, community-driven solutions:

Plantation drives to mitigate waterlogging

Cleanliness campaigns to prevent drain blockages

Avoiding littering in open drains to reduce flooding

Rainwater harvesting for water conservation

Knowledge Sharing:

RWAs and NGOs shared best practices from other areas.

Encouraged peer learning on climate adaptation strategies.

Youth Involvement:

Digital participation activity with students.

Focused on climate hazard vulnerability analysis, in collaboration with tech company RAI.

Participants:

Active participation from Self-Help Groups (SHGs), community members, RWAs, NGOs, and Andhra University representatives.

Address by GVMC Official:

Sri R. Somanarayana, Additional Commissioner of Public Health and Revenue, GVMC:

Highlighted the critical role of SHGs in waste management and flood mitigation.

Emphasized their grassroots influence as vital to making Vizag climate-resilient.

Ongoing Efforts:

With GVMC, TERI, and the T-CAP consortium driving efforts,

V-PULL continues to support collaborative, community-led solutions for sustainable urban resilience in Visakhapatnam.`,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRrBjExePecQMdQjHcQS1PqGtpMiT5usgtNL9aECGBfrpaPhVOOXkbAkNzYn-WmHIcLds&usqp=CAU",
    fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
    category: "Workshop",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRrBjExePecQMdQjHcQS1PqGtpMiT5usgtNL9aECGBfrpaPhVOOXkbAkNzYn-WmHIcLds&usqp=CAU",
      "https://media.licdn.com/dms/image/v2/D4D12AQEVaPURdL5cgg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1727421935629?e=2147483647&v=beta&t=9ZL1b6Lkk_CFaE0rUk9nyARKLU2FQIQGEQF1zQ6Ruho",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2H0xEFqTiTpRnLN8RrG7brKziWs8XLx-XVQ&s"
    ],
    organizer: "T-CAP State Project Unit",
    contact: "+91 90123-45678"
  },
  {
    id: 2,
    title: "Performance Review Meeting",
    date: "2025-04-24",
    time: "11:30 AM",
    location: "VUDA Hall, Visakhapatnam",
    description: "Quarterly performance review of Urban Local Bodies under the T-CAP initiative.",
    fullDescription: `All participating ULBs are required to attend this quarterly review meeting to present
    their progress reports and receive feedback from the State-level Review Committee.

    Key Items:
    - Indicator-based scorecards
    - Infrastructure and sanitation updates
    - Use of T-CAP monitoring dashboard
    - Recognition of high-performing ULBs
    - Planning corrective measures for underperformance`,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Government_meeting.jpg/800px-Government_meeting.jpg",
    fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
    category: "Meeting",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/d/d1/Public_meeting.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/f/fd/Government_meeting.jpg"
    ],
    organizer: "Directorate of Municipal Administration",
    contact: "+91 91234-56789"
  },
  {
    id: 3,
    title: "Sanitation Drive & Field Activity",
    date: "2025-04-28",
    time: "07:00 AM",
    location: "Various Wards, Guntur",
    description: "Ward-level field visit and sanitation awareness drive under T-CAP citizen outreach.",
    fullDescription: `This on-ground activity involves ULB staff, sanitation workers, and volunteers conducting 
    cleanliness campaigns across select wards. Citizens will be educated on their role in urban sanitation goals.

    Activities:
    - Door-to-door awareness on waste segregation
    - Ward cleanliness inspection
    - Feedback collection via mobile app
    - Rewards for active participants
    - Media coverage and photo documentation`,
    image: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Cleanliness_drive.jpg",
    fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",  
    category: "Activity",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/1/1a/Citizens_cleaning_street.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/2/2a/Cleanliness_drive.jpg"
    ],
    organizer: "Municipal Sanitation Wing - Guntur",
    contact: "+91 78901-23456"
  },
  {
    id: 4,
    title: "Capacity Building for Engineers",
    date: "2025-05-03",
    time: "09:00 AM",
    location: "Urban Training Institute, Tirupati",
    description: "Skill development program for municipal engineers on T-CAP performance indicators.",
    fullDescription: `An intensive day-long training focused on building technical understanding of infrastructure 
    KPIs under T-CAP, with real-world case studies and data-driven planning sessions.

    Agenda:
    - Urban roads and drainage benchmarks
    - Water supply and energy efficiency
    - Project monitoring tools and templates
    - Interactive lab sessions and assessments
    - Certificate distribution`,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Technical_training.jpg/800px-Technical_training.jpg",
    fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
    category: "Training",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/4/45/Workshop_technical.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/13/Technical_training.jpg"
    ],
    organizer: "Urban Infra Cell - T-CAP",
    contact: "+91 99887-65432"
  }
];


// Add these validation functions at the top of the file
const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/;  // Indian mobile number format
  return phoneRegex.test(phone);
};

const validateName = (name: string): boolean => {
  return name.trim().length >= 2 && name.trim().length <= 50;
};

const validateComment = (comment: string): boolean => {
  return comment.trim().length >= 10 && comment.trim().length <= 500;
};

// OTP Modal component
function OTPModal({ isOpen, onClose, phone, onVerificationSuccess }) {
  const { language } = useLanguage();
  const [otpValues, setOtpValues] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Add useEffect to reset OTP values when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setOtpValues(['', '', '', '']);
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOtpChange = (index: number, value: string) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) {
      return;
    }

    if (value.length > 1) {
      value = value[0];
    }

    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);

    // Auto focus next input
    if (value !== '' && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerifyOTP = async () => {
    if (otpValues.some(value => value === '')) {
      setError(language === 'en' ? 'Please enter complete OTP' : 'దయచేసి పూర్తి OTPని నమోదు చేయండి');
      return;
    }

    const otp = otpValues.join('');
    if (otp === "1234") {
      onVerificationSuccess();
      setOtpValues(['', '', '', '']); // Clear OTP after successful verification
    } else {
      setError(language === 'en' ? 'Invalid OTP' : 'చెల్లని OTP');
    }
  };

  const handleClose = () => {
    setOtpValues(['', '', '', '']);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold mb-4">
          {language === 'en' ? 'Verify Phone Number' : 'ఫోన్ నంబర్‌ను ధృవీకరించండి'}
        </h2>

        <p className="text-gray-600 mb-4">
          {language === 'en'
            ? `Enter the OTP sent to ${phone}`
            : `${phone}కి పంపిన OTPని నమోదు చేయండి`}
        </p>

        <div className="flex justify-center gap-2 mb-6">
          {otpValues.map((value, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              maxLength={1}
              value={value}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-amber-500 focus:outline-none"
              pattern="\d*"
              inputMode="numeric"
            />
          ))}
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <button
          onClick={handleVerifyOTP}
          className="w-full bg-amber-800 text-white py-2 rounded-md hover:bg-amber-700 transition-colors duration-300"
        >
          {language === 'en' ? 'Verify OTP' : 'OTPని ధృవీకరించండి'}
        </button>
      </div>
    </div>
  );
}

// Add this type inside your component
type SocialPlatform = 'facebook' | 'twitter' | 'instagram' | 'youtube';

// Add these discussion types
const discussionTypes = [
  {
    id: 'idea',
    icon: 'Lightbulb',
    title: { en: 'Idea Space', te: 'ఆలోచన స్థలం' },
    tagline: { 
      en: 'Share your innovative ideas for community development',
      te: 'సమాజ అభివృద్ధి కోసం మీ సృజనాత్మక ఆలోచనలను పంచుకోండి'
    }
  },
  {
    id: 'suggestion',
    icon: 'MessageCircle',
    title: { en: 'Suggestions', te: 'సూచనలు' },
    tagline: { 
      en: 'Provide constructive suggestions to improve our initiatives',
      te: 'మా కార్యక్రమాలను మెరుగుపరచడానికి నిర్మాణాత్మక సూచనలను అందించండి'
    }
  },
  {
    id: 'general',
    icon: 'Users',
    title: { en: 'General Discussion', te: 'సాధారణ చర్చ' },
    tagline: { 
      en: "Let's discuss and share thoughts on various topics",
      te: 'వివిధ అంశాలపై చర్చించి ఆలోచనలను పంచుకుందాం'
    }
  }
];

export default function EventDetailsPage() {
  const { language } = useLanguage();
  const params = useParams();
  const eventId = parseInt(params.id as string);

  // Move all state declarations here
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [formErrors, setFormErrors] = useState({
    name: '',
    phone: '',
    comment: ''
  });
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [verifiedAction, setVerifiedAction] = useState<{
    type: 'comment' | 'reply' | 'register' | null;
    commentId?: string;
    data?: any;
  }>({ type: null });
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>('facebook');
  const [selectedFeed, setSelectedFeed] = useState<SocialFeed | null>(null);
  const [socialFeeds, setSocialFeeds] = useState<Record<SocialPlatform, SocialFeed[]>>({
    facebook: [],
    twitter: [],
    instagram: [],
    youtube: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDiscussionType, setSelectedDiscussionType] = useState('general');

  const event = events.find(e => e.id === eventId);

  // All handlers inside the component
  const validateForm = (): boolean => {
    const errors = {
      name: '',
      phone: '',
      comment: ''
    };
    let isValid = true;

    // Name validation
    if (!validateName(name)) {
      errors.name = language === 'en'
        ? 'Name should be between 2 and 50 characters'
        : 'పేరు 2 మరియు 50 అక్షరాల మధ్య ఉండాలి';
      isValid = false;
    }

    // Phone validation
    if (!validatePhone(phone)) {
      errors.phone = language === 'en'
        ? 'Please enter a valid 10-digit mobile number'
        : 'దయచేసి చెల్లుబాటు అయ్యే 10-అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి';
      isValid = false;
    }

    // Comment validation
    if (!validateComment(newComment)) {
      errors.comment = language === 'en'
        ? 'Comment should be between 10 and 500 characters'
        : 'వ్యాఖ్య 10 మరియు 500 అక్షరాల మధ్య ఉండాలి';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmitComment = async () => {
    if (!validateForm()) {
      return;
    }

    // Always require OTP for new comment
    setVerifiedAction({
      type: 'comment',
      data: {
        text: newComment,
        author: name,
        phone: phone,
      }
    });
    setShowOTPModal(true);
  };

  const handleLike = (commentId: string) => {
    setComments(comments.map(comment =>
      comment.id === commentId
        ? { ...comment, likes: comment.likes + 1 }
        : comment
    ));
  };

  const handleReply = (commentId: string) => {
    setReplyTo(commentId);
    setReplyText('');
  };

  const submitReply = (commentId: string) => {
    if (!replyText.trim()) {
      return;
    }

    // Always require OTP for new reply
    setVerifiedAction({
      type: 'reply',
      commentId,
      data: {
        text: replyText,
        author: name,
        phone: phone,
      }
    });
    setShowOTPModal(true);
  };

  const handleRegister = () => {
    if (!validatePhone(phone)) {
      setFormErrors(prev => ({
        ...prev,
        phone: language === 'en'
          ? 'Please enter a valid phone number'
          : 'దయచేసి చెల్లుబాటు అయ్యే ఫోన్ నంబర్‌ను నమోదు చేయండి'
      }));
      return;
    }
    setVerifiedAction({ type: 'register' });
    setShowOTPModal(true);
  };

  const handleVerificationSuccess = () => {
    setShowOTPModal(false);

    if (verifiedAction.type === 'reply' && verifiedAction.commentId) {
      // Add the reply to the comment
      const newReply = {
        id: `reply-${Date.now()}`,
        text: verifiedAction.data.text,
        author: verifiedAction.data.author,
        date: new Date().toISOString(),
        likes: 0
      };

      setComments(comments.map(comment => 
        comment.id === verifiedAction.commentId
          ? {
              ...comment,
              replies: [...comment.replies, newReply]
            }
          : comment
      ));

      // Reset reply form
      setReplyTo(null);
      setReplyText('');
      setName('');
      setPhone('');
    }

    // Reset verification action
    setVerifiedAction({ type: null });
  };

  const fetchSocialFeeds = async () => {
    try {
      const response = await fetch('/api/social');
      const data = await response.json();
      setSocialFeeds(data);
    } catch (error) {
      console.error('Error fetching social feeds:', error);
    }
  };

  useEffect(() => {
    fetchSocialFeeds();
  }, []);

  // Update useEffect to handle loading state properly
  useEffect(() => {
    setIsLoading(true);
    // Add a small delay to simulate loading and ensure embed initialization
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [selectedPlatform]);

  if (!event) {
    return <div>Event not found</div>;
  }

  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden">
        <PageHeader
          title={event.title}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Citizen Engagement', href: '/media/communication-engagement/event-list' },
            { label: event.title , href: `/media/communication-engagement/event-list/event-detail/${event.id}`}
          ]}
        />

        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* <Link
              href="/media/communication-engagement/event-list"
              className="inline-flex items-center text-amber-800 hover:text-amber-700 mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Events
            </Link> */}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Event Information</h2>
                <div className='flex flex-col gap-4 grid grid-cols-2'>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Organizer
                    </h3>
                    <p className="mt-1 text-base text-gray-900">{event.organizer}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Contact
                    </h3>
                    <p className="mt-1 text-base text-gray-900">{event.contact}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Date & Time
                    </h3>
                    <p className="mt-1 text-base text-gray-900">
                      {new Date(event.date).toLocaleDateString()} at {event.time}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Location
                    </h3>
                    <p className="mt-1 text-base text-gray-900">{event.location}</p>
                  </div>
                </div>
                

                {/* Hero Image */}
                <div className="relative h-96 rounded-lg overflow-hidden">
                  <Image
                    src={event.image ? event.image : event.fallbackImage}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Event Details */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
                    {event.category}
                  </span>

                  <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    {event.title}
                  </h1>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-5 w-5 mr-3" />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <Clock className="h-5 w-5 mr-3" />
                      <span>{event.time}</span>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-5 w-5 mr-3" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="prose max-w-none">
                    <p className="whitespace-pre-line">{event.fullDescription}</p>
                  </div>
                </div>

                {/* Image Gallery */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Event Gallery</h2>
                  <div className="mt-8">
                    <LightGallery
                      speed={500}
                      plugins={[lgThumbnail, lgZoom]}
                      elementClassNames="grid grid-cols-3 gap-4"
                    >
                      {event.gallery.map((image, index) => (
                        <a
                          key={index}
                          href={image}
                          className="relative group gallery-item"
                        >
                          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                            <Image
                              src={image}
                              alt={`Gallery image ${index + 1}`}
                              fill
                              className="object-cover transition-transform group-hover:scale-105"
                            />
                            {/* Add eye icon overlay */}
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                              <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                          </div>
                        </a>
                      ))}
                    </LightGallery>
                  </div>
                </div>

                {/* Discussion Section */}
                {/* <div className="bg-white rounded-lg shadow-md p-6 mt-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {language === 'en' ? 'Discussion Forum' : 'చర్చా వేదిక'}
                  </h2>

                  <div className="flex justify-center space-x-6 mb-8">
                    {discussionTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setSelectedDiscussionType(type.id)}
                        className={cn(
                          "flex items-center space-x-3 px-4 py-2 rounded-lg transition-all",
                          selectedDiscussionType === type.id 
                            ? "bg-amber-50 text-amber-900 shadow-md" 
                            : "text-gray-600 hover:bg-amber-50/50"
                        )}
                      >
                        <div className={cn(
                          "p-2 rounded-full",
                          selectedDiscussionType === type.id 
                            ? "bg-amber-100" 
                            : "bg-gray-100"
                        )}>
                          {type.icon === 'Lightbulb' && <Lightbulb className="w-5 h-5" />}
                          {type.icon === 'MessageCircle' && <MessageCircle className="w-5 h-5" />}
                          {type.icon === 'Users' && <Users className="w-5 h-5" />}
                        </div>
                        <span className="font-medium">{type.title[language]}</span>
                      </button>
                    ))}
                  </div>

                  <p className="text-center text-gray-600 italic mb-6">
                    {discussionTypes.find(t => t.id === selectedDiscussionType)?.tagline[language]}
                  </p>

                  <div className="mb-8 space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {language === 'en' ? 'Name' : 'పేరు'}
                        </label>
                        <div className="flex flex-col">
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                setFormErrors(prev => ({ ...prev, name: '' }));
                              }}
                              className={`pl-10 w-full rounded-md border ${formErrors.name ? 'border-red-500' : 'border-gray-300'
                                } py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500`}
                              placeholder={language === 'en' ? 'Your name' : 'మీ పేరు'}
                            />
                          </div>
                          {formErrors.name && (
                            <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {language === 'en' ? 'Phone' : 'ఫోన్'}
                        </label>
                        <div className="flex flex-col">
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => {
                                setPhone(e.target.value);
                                setFormErrors(prev => ({ ...prev, phone: '' }));
                              }}
                              className={`pl-10 w-full rounded-md border ${formErrors.phone ? 'border-red-500' : 'border-gray-300'
                                } py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500`}
                              placeholder={language === 'en' ? 'Your phone number' : 'మీ ఫోన్ నంబర్'}
                            />
                          </div>
                          {formErrors.phone && (
                            <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {language === 'en' ? 'Comment' : 'వ్యాఖ్య'}
                      </label>
                      <textarea
                        value={newComment}
                        onChange={(e) => {
                          setNewComment(e.target.value);
                          setFormErrors(prev => ({ ...prev, comment: '' }));
                        }}
                        rows={4}
                        className={`w-full rounded-md border ${formErrors.comment ? 'border-red-500' : 'border-gray-300'
                          } py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500`}
                        placeholder={language === 'en' ? 'Share your thoughts...' : 'మీ ఆలోచనలను పంచుకోండి...'}
                      />
                      {formErrors.comment && (
                        <p className="text-red-500 text-sm mt-1">{formErrors.comment}</p>
                      )}
                    </div>

                    <button
                      onClick={handleSubmitComment}
                      className="bg-amber-800 text-white px-6 py-2 rounded-md hover:bg-amber-700 transition-colors duration-300"
                    >
                      {language === 'en' ? 'Post Comment' : 'వ్యాఖ్యను పోస్ట్ చేయండి'}
                    </button>
                  </div>

                  <div className="space-y-6">
                    {comments.map(comment => (
                      <div key={comment.id} className="border-b border-gray-200 pb-6">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-gray-900">{comment.author}</h3>
                            <p className="text-sm text-gray-500">
                              {new Date(comment.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <p className="mt-2 text-gray-600">{comment.text}</p>
                        <div className="mt-4 flex items-center space-x-4">
                          <button
                            onClick={() => handleLike(comment.id)}
                            className="flex items-center text-gray-500 hover:text-amber-600"
                          >
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            <span>{comment.likes}</span>
                          </button>
                          <button
                            onClick={() => handleReply(comment.id)}
                            className="flex items-center text-gray-500 hover:text-amber-600"
                          >
                            <Reply className="w-4 h-4 mr-1" />
                            <span>{language === 'en' ? 'Reply' : 'ప్రత్యుత్తరం'}</span>
                          </button>
                        </div>

                        {replyTo === comment.id && (
                          <div className="mt-4 ml-8 space-y-4">
                            <div className="flex gap-4">
                              <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  {language === 'en' ? 'Name' : 'పేరు'}
                                </label>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                  <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => {
                                      setName(e.target.value);
                                      setFormErrors(prev => ({ ...prev, name: '' }));
                                    }}
                                    className={`pl-10 w-full rounded-md border ${formErrors.name ? 'border-red-500' : 'border-gray-300'
                                      } py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500`}
                                    placeholder={language === 'en' ? 'Your name' : 'మీ పేరు'}
                                  />
                                </div>
                              </div>
                              <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  {language === 'en' ? 'Phone' : 'ఫోన్'}
                                </label>
                                <div className="relative">
                                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                  <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => {
                                      setPhone(e.target.value);
                                      setFormErrors(prev => ({ ...prev, phone: '' }));
                                    }}
                                    className={`pl-10 w-full rounded-md border ${formErrors.phone ? 'border-red-500' : 'border-gray-300'
                                      } py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500`}
                                    placeholder={language === 'en' ? 'Your phone number' : 'మీ ఫోన్ నంబర్'}
                                  />
                                </div>
                              </div>
                            </div>

                            <textarea
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              className="w-full rounded-md border border-gray-300 py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
                              rows={2}
                              placeholder={language === 'en' ? 'Write a reply...' : 'ప్రత్యుత్తరం రాయండి...'}
                            />
                            <div className="mt-2 flex justify-end space-x-2">
                              <button
                                onClick={() => {
                                  setReplyTo(null);
                                  setReplyText('');
                                }}
                                className="px-4 py-1 text-gray-600 hover:text-gray-800"
                              >
                                {language === 'en' ? 'Cancel' : 'రద్దు చేయండి'}
                              </button>
                              <button
                                onClick={() => {
                                  if (!validateName(name) || !validatePhone(phone) || !replyText.trim()) {
                                    setFormErrors({
                                      name: !validateName(name) ? (language === 'en' ? 'Name is required' : 'పేరు అవసరం') : '',
                                      phone: !validatePhone(phone) ? (language === 'en' ? 'Valid phone number is required' : 'చెల్లుబాటు అయ్యే ఫోన్ నంబర్ అవసరం') : '',
                                      comment: ''
                                    });
                                    return;
                                  }
                                  setVerifiedAction({
                                    type: 'reply',
                                    commentId: comment.id,
                                    data: {
                                      text: replyText,
                                      author: name,
                                      phone: phone,
                                    }
                                  });
                                  setShowOTPModal(true);
                                }}
                                className="px-4 py-1 bg-amber-800 text-white rounded-md hover:bg-amber-700"
                              >
                                {language === 'en' ? 'Submit' : 'సమర్పించండి'}
                              </button>
                            </div>
                          </div>
                        )}

                        {comment.replies.length > 0 && (
                          <div className="mt-4 ml-8 space-y-4">
                            {comment.replies.map(reply => (
                              <div key={reply.id} className="border-l-2 border-gray-200 pl-4">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h4 className="font-medium text-gray-900">{reply.author}</h4>
                                    <p className="text-sm text-gray-500">
                                      {new Date(reply.date).toLocaleDateString()}
                                    </p>
                                  </div>
                                </div>
                                <p className="mt-1 text-gray-600">{reply.text}</p>
                                <div className="mt-2">
                                  <button
                                    onClick={() => handleLike(reply.id)}
                                    className="flex items-center text-gray-500 hover:text-amber-600"
                                  >
                                    <ThumbsUp className="w-3 h-3 mr-1" />
                                    <span className="text-sm">{reply.likes}</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div> */}

                {/* OTP Modal */}
                {/* <OTPModal
                  isOpen={showOTPModal}
                  onClose={() => {
                    setShowOTPModal(false);
                    setVerifiedAction({ type: null });
                  }}
                  phone={phone}
                  onVerificationSuccess={handleVerificationSuccess}
                /> */}

              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Social Feed</h2>
                  
                  {/* Social Media Platform Selector */}
                  <div className="flex justify-center space-x-4 mb-6">
                    <button
                      onClick={() => setSelectedPlatform('facebook')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'facebook' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Facebook className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setSelectedPlatform('twitter')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'twitter' 
                          ? 'bg-sky-500 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Twitter className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setSelectedPlatform('instagram')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'instagram' 
                          ? 'bg-pink-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Instagram className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setSelectedPlatform('youtube')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'youtube' 
                          ? 'bg-red-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Youtube className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Social Media Feeds */}
                  <div className="w-full overflow-hidden">
                    <div className="flex justify-center">
                      {selectedPlatform === 'facebook' && (
                        <div className="w-full max-w-2xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://www.facebook.com/TERIIN" />
                            </div>
                          ) : (
                            <FacebookEmbed 
                              url="https://www.facebook.com/TERIIN/videos/1873562523396059" 
                              width="100%" 
                              onLoad={() => setIsLoading(false)}
                              key="facebook-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}

{selectedPlatform === 'instagram' && (
                        <div className="w-full max-w-xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://www.instagram.com/gvmc_visakhapatnam/" />
                            </div>
                          ) : (
                            <InstagramEmbed 
                              url="https://www.instagram.com/gvmc_visakhapatnam/p/DGD3BOcTu44/?img_index=3"
                              width="100%"
                              captioned 
                              onLoad={() => setIsLoading(false)}
                              key="instagram-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}

                      {selectedPlatform === 'twitter' && (
                        <div className="w-full max-w-xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://x.com/teriin" />
                            </div>
                          ) : (
                            <XEmbed 
                              url="https://x.com/teriin/status/1494643766157840404"
                              width="100%" 
                              onLoad={() => setIsLoading(false)}
                              key="twitter-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}

                      {selectedPlatform === 'youtube' && (
                        <div className="w-full max-w-xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://www.youtube.com/@teri" />
                            </div>
                          ) : (
                            <YouTubeEmbed 
                              url="https://www.youtube.com/watch?v=FfIYe5_vK8o&ab_channel=TERI"
                              width="100%" 
                              height={500}
                              onLoad={() => setIsLoading(false)}
                              key="youtube-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feed Modal */}
      <Dialog
        open={selectedFeed !== null}
        onClose={() => setSelectedFeed(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/70" aria-hidden="true" />
        
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-4xl w-full bg-white rounded-lg overflow-hidden">
            <div className="relative aspect-video">
              {selectedFeed?.type === 'video' ? (
                <iframe
                  src={selectedFeed.url}
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              ) : (
                <Image
                  src={selectedFeed?.thumbnail || ''}
                  alt={selectedFeed?.title || ''}
                  fill
                  className="object-contain"
                />
              )}
            </div>
            
            {selectedFeed?.title && (
              <div className="p-4 border-t">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedFeed.title}
                </h3>
              </div>
            )}
            
            <button
              onClick={() => setSelectedFeed(null)}
              className="absolute top-2 right-2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"
            >
              <X className="w-5 h-5" />
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
} 