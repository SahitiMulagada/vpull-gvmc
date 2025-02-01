'use client';
import { useState, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';

interface GrievanceTktDtlsProps {
  ticketId?: string;
}

interface Attachment {
  id: string;
  name: string;
  type: string;
  url: string;
  thumbnailUrl: string;
  size?: number;
}

interface Comment {
  id: string;
  text: string;
  author: string;
  timestamp: string;
  attachments: Attachment[];
}

export default function GrievanceTktDtls({ ticketId }: GrievanceTktDtlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTicketId = ticketId || searchParams.get('ticketId') || '';
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [newComment, setNewComment] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedAttachment, setSelectedAttachment] = useState<Attachment | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      text: 'Initial complaint received',
      author: 'John Doe',
      timestamp: '2025-01-20 10:30 AM',
      attachments: [
        {
          id: 'att1',
          name: 'issue-photo-1.jpg',
          type: 'image/jpeg',
          url: '/placeholder.jpg',
          thumbnailUrl: '/placeholder.jpg',
          size: 1024 * 1024 // 1MB
        }
      ]
    }
  ]);

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_FILE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    setUploadError(null);
    
    if (files) {
      const newFiles = Array.from(files);
      const invalidFiles = newFiles.filter(
        file => !ALLOWED_FILE_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE
      );

      if (invalidFiles.length > 0) {
        setUploadError(
          `Some files were not added: ${invalidFiles
            .map(f => f.name)
            .join(', ')}. Files must be under ${formatFileSize(MAX_FILE_SIZE)} and of allowed types.`
        );
        return;
      }

      setSelectedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleCommentSubmit = () => {
    if (!newComment.trim() && selectedFiles.length === 0) return;

    const attachments: Attachment[] = selectedFiles.map((file, index) => ({
      id: `new-att-${index}`,
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),
      thumbnailUrl: URL.createObjectURL(file)
    }));

    const newCommentObj: Comment = {
      id: `comment-${Date.now()}`,
      text: newComment,
      author: 'Current User',
      timestamp: new Date().toLocaleString(),
      attachments
    };

    setComments(prev => [...prev, newCommentObj]);
    setNewComment('');
    setSelectedFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleBack = () => {
    console.log('Back button clicked');
    router.push('/citizen/grievances');
  };

  function getSLAStatusColor() {
    // You can implement the logic based on your SLA status
    return 'bg-green-100 text-green-800'; // Default color
  }

  return (
    <div className=" mx-auto bg-gray-50 rounded-xl overflow-hidden">
      {/* Header Section with Gradient */}
      <div className="bg-[radial-gradient(#d7e3f3_10px,transparent_8px)] [background-size:16px_16px] px-6 py-6 pb-3 sm:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleBack()}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/50  hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <div>
              <h1 className="text-2xl font-bold ">Grievance Details</h1>
              <p className="text-blue-500 text-sm mt-1">Ticket ID: {currentTicketId}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              In Progress
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSLAStatusColor()}`}>
              SLA: 2 Days Left
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white">
        {/* Info Cards Grid */}
        <div className=" p-6">
          {/* Quick Stats */}
          

          
          <div className="bg-gray-50 rounded-lg p-4 space-y-4 col-span-2">
          

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Location Info */}
              <div className="border-r">
                <h4 className="text-base font-semibold bg-gradient-to-r mr-2 from-indigo-50 to-rose-50 text-gray-800 border-l-4 border-indigo-500 pl-3 py-2 mb-4 rounded-r-md">Location Information</h4>
                <div >
                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">City</p>
                      <p className="text-sm font-medium text-gray-900">Vijayawada</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Sachivalayam</p>
                      <p className="text-sm font-medium text-gray-900">Ward 3 Sachivalayam</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Category Info */}
              <div className="border-r">
                <h4 className="text-base font-semibold bg-gradient-to-r mr-2 from-indigo-50 to-rose-50 text-gray-800 border-l-4 border-rose-500 pl-3 py-2 mb-4 rounded-r-md">Category Information</h4>
                <div >
                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Category</p>
                      <p className="text-sm font-medium text-gray-900">Sanitation</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Sub-category</p>
                      <p className="text-sm font-medium text-gray-900">Garbage Collection</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Source</p>
                      <p className="text-sm font-medium text-gray-900">Mobile App</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assignment Info */}
              <div>
                <h4 className="text-base font-semibold bg-gradient-to-r from-indigo-50 to-rose-50 text-gray-800 border-l-4 border-amber-500 pl-3 py-2 mb-4 rounded-r-md">Assignment Information</h4>
                <div >
                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Assigned To</p>
                      <p className="text-sm font-medium text-gray-900">John Doe</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Created On</p>
                      <p className="text-sm font-medium text-gray-900">Jan 19, 2025</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Assigned On</p>
                      <p className="text-sm font-medium text-gray-900">Jan 20, 2025</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

     

        
        </div>

        {/* Timeline Section */}
        <div className="border-t border-gray-100 bg-white">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Status Timeline</h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gray-200"></div>

              {/* Timeline Items */}
              <div className="space-y-8">
                <div className="relative pl-12">
                  <div className="absolute left-2 -translate-x-1/2 w-6 h-6 rounded-full border-2 border-blue-500 bg-white flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                  </div>
                  <div className="bg-white rounded-lg border border-gray-100 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-900">Ticket Created</h4>
                      <span className="text-xs text-gray-500">Jan 19, 2025 - 10:30 AM</span>
                    </div>
                    <p className="text-sm text-gray-600">Grievance ticket was created through mobile app</p>
                  </div>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-2 -translate-x-1/2 w-6 h-6 rounded-full border-2 border-green-500 bg-white flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                  </div>
                  <div className="bg-white rounded-lg border border-gray-100 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-900">Assigned to Department</h4>
                      <span className="text-xs text-gray-500">Jan 20, 2025 - 11:00 AM</span>
                    </div>
                    <p className="text-sm text-gray-600">Ticket assigned to Sanitation Department - Ward 3</p>
                  </div>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-2 -translate-x-1/2 w-6 h-6 rounded-full border-2 border-yellow-500 bg-white flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                  </div>
                  <div className="bg-white rounded-lg border border-gray-100 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-900">In Progress</h4>
                      <span className="text-xs text-gray-500">Jan 20, 2025 - 2:30 PM</span>
                    </div>
                    <p className="text-sm text-gray-600">Team has started working on the issue</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comments Section with Enhanced UI */}
        <div className="border-t border-gray-100 bg-gray-50">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Comments & Updates</h3>
              <span className="text-sm text-gray-500">{comments.length} comments</span>
            </div>

            <div className="space-y-6">
              {/* Comment Items */}
              {comments.map((comment) => (
                <div key={comment.id} className="bg-white rounded-lg shadow-sm p-4">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-rose-500 flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {comment.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-gray-900">{comment.author}</h4>
                        <span className="text-xs text-gray-500">{comment.timestamp}</span>
                      </div>
                      <p className="mt-1 text-sm text-gray-700">{comment.text}</p>
                      
                      {/* Attachments Display */}
                      {comment.attachments.length > 0 && (
                        <div className="mt-3">
                          <div className="flex flex-wrap gap-3">
                            {comment.attachments.map((attachment) => (
                              <button
                                key={attachment.id}
                                onClick={() => setSelectedAttachment(attachment)}
                                className="group relative flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors"
                              >
                                <div className="w-8 h-8 relative rounded overflow-hidden">
                                  <Image
                                    src={attachment.thumbnailUrl}
                                    alt={attachment.name}
                                    width={32}
                                    height={32}
                                    className="object-cover"
                                  />
                                </div>
                                <span className="text-sm text-gray-700 group-hover:text-gray-900">
                                  {attachment.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Add Comment Section */}
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <textarea
                      rows={3}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="block w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                      placeholder="Add your comment..."
                    />
                    
                    {/* Selected Files Preview */}
                    {selectedFiles.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedFiles.map((file, index) => (
                          <div key={index} className="relative group">
                            <div className="flex items-center space-x-2 bg-gray-50 rounded-md p-2">
                              <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded">
                                {file.type.startsWith('image/') ? (
                                  <img
                                    src={URL.createObjectURL(file)}
                                    alt={file.name}
                                    className="w-full h-full object-cover rounded"
                                  />
                                ) : (
                                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                )}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-600">{file.name}</span>
                                <span className="text-xs text-gray-400">{formatFileSize(file.size)}</span>
                              </div>
                              <button
                                onClick={() => handleRemoveFile(index)}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Error Message */}
                    {uploadError && (
                      <div className="mt-2 text-sm text-red-600">
                        {uploadError}
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileSelect}
                          multiple
                          className="hidden"
                          accept={ALLOWED_FILE_TYPES.join(',')}
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1"
                          disabled={isUploading}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                          </svg>
                          <span>Attach</span>
                        </button>
                        <span className="text-xs text-gray-400">
                          Max {formatFileSize(MAX_FILE_SIZE)} per file
                        </span>
                      </div>
                      <button
                        onClick={handleCommentSubmit}
                        disabled={isUploading || (!newComment.trim() && selectedFiles.length === 0)}
                        className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white ${
                          isUploading || (!newComment.trim() && selectedFiles.length === 0)
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                        } transition-colors`}
                      >
                        {isUploading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Uploading...
                          </>
                        ) : (
                          'Post Comment'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Attachment Preview Modal */}
        {selectedAttachment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full mx-4 overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-gray-900">{selectedAttachment.name}</h3>
                  {selectedAttachment.size && (
                    <span className="text-sm text-gray-500">
                      {formatFileSize(selectedAttachment.size)}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setSelectedAttachment(null)}
                  className="text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="p-4">
                {selectedAttachment.type.startsWith('image/') ? (
                  <div className="relative w-full" style={{ height: '70vh' }}>
                    <Image
                      src={selectedAttachment.url}
                      alt={selectedAttachment.name}
                      layout="fill"
                      objectFit="contain"
                      className="rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="w-16 h-16 mb-4 text-gray-400">
                      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      Preview not available for this file type
                    </p>
                    <a
                      href={selectedAttachment.url}
                      download={selectedAttachment.name}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download {selectedAttachment.name}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}