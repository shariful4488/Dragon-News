import { FaEye, FaRegBookmark, FaStar } from "react-icons/fa";
import { BsShareFill } from "react-icons/bs";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    details,
    total_view,
    rating,
    tags,
  } = news;

  const formattedDate = new Date(news.author.published_date).toLocaleDateString();

  return (
    <div className="card w-full bg-base-100 shadow-xl  rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex bg-base-200 items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
             {formattedDate}
            </p>
          </div>
        </div>
        <button className="text-gray-500 hover:text-primary transition flex gap-1">
          <FaRegBookmark></FaRegBookmark>
          <BsShareFill size={18} />
        </button>
      </div>

      {/* Image */}
      <figure>
        <img
          src={thumbnail_url}
          alt="News Thumbnail"
          className="w-full h-56 object-cover"
        />
      </figure>

      {/* Body */}
      <div className="card-body p-4">
        <h2 className="card-title text-lg font-bold">{title}</h2>
        <p className="text-sm text-gray-600">
          {details.length > 200 ? details.slice(0, 200) + "..." : details}
        </p>
        <a
          href="#"
          className="text-primary font-semibold text-sm hover:underline mt-2"
        >
          Read More
        </a>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4  mt-3">
          <div className="flex items-center gap-1 text-warning">
            <FaStar /> <span className="font-semibold">{rating.number}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaEye /> <span className="text-sm">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
