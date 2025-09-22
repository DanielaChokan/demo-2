import { Field, reduxForm } from "redux-form";
import { Textarea } from '../../common/FormsControls/FormsControls';
import { maxLengthCreator, required } from '../../../utils/validators/validators';

const maxLength50 = maxLengthCreator(50);

const AddMessageFrom = (props) => {
    return <form onSubmit={props.handleSubmit}>
        <div>
            <Field component={Textarea} validate={[required, maxLength50]} name='newMessageText' placeholder='Enter your message'/>
        </div>
        <div>
            <button>Add message</button>
        </div>
    </form>
}

const AddMessageForm = reduxForm({form: 'dialogAddMessageFrom'})(AddMessageFrom)

export default AddMessageForm;