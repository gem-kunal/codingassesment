app.post('/uploadFileToS3',upload.single('image'),async(req,res)=>{
    try{
        const file=req.file;
        const params={
            Bucket:'Yours bucket name',
            Key:`${Date.now()}_${file.originalname}`,
            Body:file.buffer,
            ContentType: file.mimetype

        }
        await s3.send(new PutObjectCommand(params));
        const fileUrl=`https://${'yours bucket name'}.s3.${'your aws region name'}.amazonaws.com/${params.Key}`
        res.json({message:'File successfully uploaded',fileUrl:fileUrl})
    }
    catch(err){
        res.status(500).json({error:err});
    }
})