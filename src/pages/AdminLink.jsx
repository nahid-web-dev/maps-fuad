import React, { useContext, useState } from 'react';
import { FaClipboard, FaLink, FaInfoCircle, FaUser, FaLock, FaDesktop } from 'react-icons/fa';
import { MdContentCopy } from 'react-icons/md';
import { useOutlet, useOutletContext } from 'react-router-dom';

const AdminLink = () => {
  const [copied, setCopied] = useState(false);

  const { isUserAuthenticated, userData } = useOutletContext()

  // The link to be copied

  const link = `http://google-mapss.netlify.app/${userData?.email?.split('@')[0]}`


  // Handle copy to clipboard functionality
  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Reset copied state after 2 seconds
  };

  if (!isUserAuthenticated) {
    return <div></div>
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:px-8 sm:px-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2 text-lg">
          Access your admin dashboard using the link below. You can easily copy the link for quick access.
        </p>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-6">
        {/* Link Info Section */}
        <div className="bg-white shadow-xl rounded-lg p-6 sm:w-1/2 sm:min-w-[420px] w-full">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FaLink className="text-green-600 text-2xl" />
              <h2 className="text-xl font-semibold text-gray-700">Admin Panel Link</h2>
            </div>
            <FaInfoCircle className="text-gray-500 text-xl" />
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3 mb-4">
            <p className="text-gray-800 text-sm bg-gray-200 w-full text-center py-2 rounded-lg flex-1">
              {link}
            </p>
            <button
              onClick={handleCopy}
              className="text-white bg-blue-600 hover:bg-blue-700 py-2 px-4 rounded-lg flex items-center"
            >
              {copied ? (
                <>
                  <MdContentCopy className="text-lg mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <FaClipboard className="text-lg mr-2" />
                  Copy Link
                </>
              )}
            </button>
          </div>

          <p className="text-gray-600 text-sm">
            Simply click the "Copy Link" button to copy your admin panel URL to the clipboard.
            You can then paste it in the browser's address bar to access the admin panel.
          </p>
        </div>

        {/* Extra Information */}
        <div className="bg-white shadow-xl rounded-lg p-6 md:w-1/3 md:min-w-[400px] w-full">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Dashboard Tools</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FaUser className="text-gray-600 text-lg" />
              <p className="text-gray-700">Manage users, view analytics, and more.</p>
            </div>
            <div className="flex items-center gap-2">
              <FaLock className="text-gray-600 text-lg" />
              <p className="text-gray-700">Secure login with admin privileges only.</p>
            </div>
            <div className="flex items-center gap-2">
              <FaDesktop className="text-gray-600 text-lg" />
              <p className="text-gray-700">Access your dashboard from any device.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLink;
