import s from './Post.module.css';

const Post = (props) => {
    return (
        <div className={s.item}>
            <img src="https://ids.si.edu/ids/deliveryService?id=NZP-20140817-6602RG-000003&max_w=550" alt="" />
            {props.message}
            <div>
                <span>like {props.like_counts}</span>
            </div>
        </div>
    );
}

export default Post;