import React from "react";
import Note from "./Note";
import NoteForm from "./NoteForm";
import "./NotesApp.css"

class NotesApp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notes: [],
            title: "",
            description: "",
            tagInput: "",
            selectedTags: []
        };
    }

    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    addNote = () => {
        if (!this.state.title.trim()) return;

        const newNote = {
            id: Date.now(),
            title: this.state.title,
            description: this.state.description,
            tags: this.state.tagInput
                .split(",")
                .map((t) => t.trim())
                .filter((t) => t)
        };

        this.setState({
            notes: [...this.state.notes, newNote],
            title: "",
            description: "",
            tagInput: ""
        });
    };

    toggleTag = (tag) => {
        if (this.state.selectedTags.includes(tag)) {
            this.setState({
                selectedTags: this.state.selectedTags.filter((t) => t !== tag)
            });
        } else {
            this.setState({
                selectedTags: [...this.state.selectedTags, tag]
            });
        }
    };

    deleteNote = (id) => {
        this.setState({
            notes: this.state.notes.filter((note) => note.id !== id)
        });
    };

    render() {
        const { notes, title, description, tagInput, selectedTags } = this.state;

        let allTags = [];
        notes.forEach((note) => {
            note.tags.forEach((tag) => {
                if (tag && !allTags.includes(tag)) {
                    allTags.push(tag);
                }
            });
        });

        const filteredNotes =
            selectedTags.length === 0
                ? notes
                : notes.filter((note) =>
                    selectedTags.every((tag) => note.tags.includes(tag))
                );

        return (
            <div className="notes-app">
                <NoteForm
                    title={title}
                    description={description}
                    tagInput={tagInput}
                    onChange={this.handleChange}
                    onAdd={this.addNote}
                />

                <h2 className="section-title">Filter by tags</h2>
                <div className="tags-filter">
                    {allTags.map((tag) => (
                        <label key={tag} className="tag-checkbox">
                            <input
                                type="checkbox"
                                checked={selectedTags.includes(tag)}
                                onChange={() => this.toggleTag(tag)}
                            />
                            <span>#{tag}</span>
                        </label>
                    ))}
                </div>

                <h2 className="section-title">Notes</h2>
                <ul className="notes-list">
                    {filteredNotes.map((note) => (
                        <Note key={note.id} note={note} onDelete={this.deleteNote} />
                    ))}
                </ul>
            </div>
        );
    }
}

export default NotesApp;
