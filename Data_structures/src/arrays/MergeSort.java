package arrays;

import java.util.Arrays;

public class MergeSort {
    public static void msort(int []arr, int start, int mid , int end){
        int [] crr = new int[arr.length];
        int i=start,j=mid,k=start;

        while(i<mid && j<end){
            if(arr[i] < arr[j]){
                crr[k] = arr[i];
                i++;
                k++;
            }
            else{
                crr[k] = arr[j];
                j++;
                k++;
            }
        }
        while (i<mid){
            crr[k] = arr[i];
            i++;
            k++;
        }
        while (j<end){
            crr[k] = arr[j];
            j++;
            k++;
        }
        for (int it = start; it<end; it++){
            arr[it] = crr[it];
        }

    }
    public static void mergeSort(int [] arr,int start, int end){
        if(end - start == 1)
            return;
        int mid = (start + end)/2;
        mergeSort(arr,start,mid);
        mergeSort(arr,mid,end);
        msort(arr,start,mid,end);
    }
    public static void main(String[] args) {
        int [] arr = {1,3,1,2,7,9,1,2,5,3,6};
        mergeSort(arr,0,arr.length);
        System.out.println(Arrays.toString(arr));
    }
}
