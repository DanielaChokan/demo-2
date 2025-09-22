import { maxLengthCreator, required } from '../../../utils/validators/validators';
import { Textarea } from '../../common/FormsControls/FormsControls';
import s from './MyPosts.module.css';
import Post from './Posts/Post';
import React from 'react';
import { Field, reduxForm } from "redux-form";

const MyPosts = React.memo((props) => {

    console.log("MyPosts rendering");

    let postsElements = props.posts.map(post => <Post message={post.message} like_counts={post.like_counts} />)

    let onAddPost = (values) => {
        props.addPost(values.newPostText);
    }

    return (
        <div className={s.postsBlock}>
            <h3>My posts</h3>
            <div>
                New post
            </div>
            <AddPostForm onSubmit={onAddPost} />
            <div className={s.posts}>
                {postsElements}
            </div>
        </div>
    );
})

const maxLength10 = maxLengthCreator(10);

const AddNewPost = (props) => {
    return <form onSubmit={props.handleSubmit}>
        <div>
            <Field component={Textarea} placeholder='Post message' name='newPostText' validate={[required, maxLength10]} />
        </div>
        <div>
            <button>Add post</button>
        </div>
    </form>
}

const AddPostForm = reduxForm({ form: 'profileAddPostForm' })(AddNewPost)

export default MyPosts;