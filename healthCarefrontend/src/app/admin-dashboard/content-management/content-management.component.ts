import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-content-management',
  templateUrl: './content-management.component.html',
  styleUrls: ['./content-management.component.scss']
})
export class ContentManagementComponent implements OnInit {
  contents: any[] = [];
  newContent = { title: '', description: '' };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.getAllContents();
  }

  getAllContents(): void {
    this.userService.getAllUsers().subscribe(
      (data) => {
        this.contents = data; // Assuming the service returns content data
      },
      (error) => {
        console.error('Error fetching contents:', error);
      }
    );
  }

  addContent(content: any): void {
    this.userService.addContent(content).subscribe(
      (data) => {
        this.contents.push(data);
        this.newContent = { title: '', description: '' }; // Reset form
        console.log('Content added successfully');
      },
      (error) => {
        console.error('Error adding content:', error);
      }
    );
  }

  deleteContent(contentId: string): void {
    this.userService.deleteContent(contentId).subscribe(
      () => {
        this.contents = this.contents.filter(content => content.id !== contentId);
        console.log('Content deleted successfully');
      },
      (error) => {
        console.error('Error deleting content:', error);
      }
    );
  }

  editContent(content: any): void {
    // Logic for editing content can be implemented here
  }
}
