import { useState } from 'react';
import axios from 'axios';

const CommentSection = ({ blogId, comments, user, onCommentAdded }) => {
  const [text, setText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Login to comment");
    
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post(`http://localhost:5000/api/blogs/${blogId}/comment`, { text }, config);
      onCommentAdded(data);
      setText('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mt-12 pt-12 border-t border-gray-100">
      <h3 className="text-2xl font-black mb-8">Comments ({comments.length})</h3>
      
      {user && (
        <form onSubmit={handleSubmit} className="mb-10">
          <textarea 
            className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 outline-none transition-all resize-none"
            placeholder="What are your thoughts?"
            rows="3"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
          <button className="mt-3 bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition">
            Post Comment
          </button>
        </form>
      )}

      <div className="space-y-6">
        {comments.map((c, i) => (
          <div key={i} className="flex gap-4 p-5 bg-white border border-gray-50 rounded-2xl">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
              {c.name[0]}
            </div>
            <div>
              <p className="font-bold text-sm text-gray-900">{c.name}</p>
              <p className="text-gray-600 mt-1">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;