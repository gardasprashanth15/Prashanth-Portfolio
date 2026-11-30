import { FormEvent, useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare, Star } from 'lucide-react';
import { ProductComment } from '../data/cafeData';

interface ProductFeedbackProps {
  productId: string;
  productName: string;
  comments: ProductComment[];
  userRating?: number;
  onRateProduct: (productId: string, productName: string, rating: number) => void;
  onAddComment: (
    productId: string,
    productName: string,
    author: string,
    rating: number,
    comment: string,
  ) => void;
}

export function ProductFeedback({
  productId,
  productName,
  comments,
  userRating,
  onRateProduct,
  onAddComment,
}: ProductFeedbackProps) {
  const [hoveredStar, setHoveredStar] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [authorName, setAuthorName] = useState<string>('');
  const [commentText, setCommentText] = useState<string>('');

  const activeStars = hoveredStar || userRating || 0;
  const latestComment = comments[0];

  const handleStarClick = (starValue: number) => {
    onRateProduct(productId, productName, starValue);
    setIsOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    const ratingToUse = userRating || 5;
    onAddComment(
      productId,
      productName,
      authorName.trim() || 'Guest',
      ratingToUse,
      trimmed,
    );
    setCommentText('');
  };

  return (
    <div className="px-5 py-3 border-t border-[#EFE3D4] bg-[#FFFDF9]">
      {/* Compact Star Rating + Reviews Toggle Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-medium text-[#7D614D] mr-0.5">Rate:</span>
          <div
            className="flex items-center gap-0.5"
            role="group"
            aria-label={`Rate ${productName} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= activeStars;
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  onClick={() => handleStarClick(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  className="p-1 cursor-pointer transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-3.5 h-3.5 ${
                      filled
                        ? 'fill-[#A86434] text-[#A86434]'
                        : 'text-[#E2D3C1] hover:text-[#A86434]'
                    }`}
                    strokeWidth={1.75}
                  />
                </button>
              );
            })}
          </div>
          {userRating ? (
            <span className="font-mono text-[11px] text-[#A86434] ml-1 tabular-nums">
              {userRating}/5
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#5C4332] hover:text-[#2B1B12] cursor-pointer tabular-nums py-1"
        >
          <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Reviews ({comments.length})</span>
          {isOpen ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Latest Review Preview when Collapsed */}
      {!isOpen && latestComment && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="mt-1.5 w-full text-left text-[11px] text-[#5C4332] hover:text-[#2B1B12] truncate cursor-pointer"
        >
          <span className="font-medium text-[#2B1B12]">{latestComment.author}:</span>{' '}
          <span className="italic">&ldquo;{latestComment.comment}&rdquo;</span>
        </button>
      )}

      {/* Expandable Small Comment Section */}
      {isOpen && (
        <div className="mt-3 pt-3 border-t border-[#EFE3D4] flex flex-col gap-3">
          {comments.length === 0 ? (
            <p className="text-xs text-[#7D614D]">
              No notes yet. Share what you thought of this item!
            </p>
          ) : (
            <div className="max-h-36 overflow-y-auto flex flex-col gap-2 pr-1">
              {comments.map((entry) => (
                <div
                  key={entry.id}
                  className="p-2.5 rounded-xl bg-[#FAF4EC] border border-[#EFE3D4] text-xs"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-[#2B1B12]">{entry.author}</span>
                    <span className="font-mono text-[11px] text-[#A86434] tabular-nums">
                      ★ {entry.rating} · <span className="text-[#7D614D]">{entry.createdAt}</span>
                    </span>
                  </div>
                  <p className="text-[#5C4332] leading-relaxed">{entry.comment}</p>
                </div>
              ))}
            </div>
          )}

          {/* Mini Comment Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your name"
                maxLength={28}
                className="sm:w-28 shrink-0 min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#FAF4EC] border border-[#E2D3C1] text-xs text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
              />
              <div className="flex gap-2 flex-1">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a quick review..."
                  maxLength={180}
                  className="flex-1 min-w-0 min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#FAF4EC] border border-[#E2D3C1] text-xs text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#6B3A1E] text-white text-xs font-semibold hover:bg-[#522B15] disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
                >
                  Post
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
